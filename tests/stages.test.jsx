// @vitest-environment happy-dom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { yearToTimestamp, buildChronoDatasetFromStory } from '../src/utils/chronoDataset';
import { extractSketchfabUid, GlbStage } from '../src/adapters/stages/GlbStage';
import { DicomStage } from '../src/adapters/stages/DicomStage';
import { LinkedArtStage } from '../src/adapters/stages/LinkedArtStage';
import { ProvenanceStage } from '../src/adapters/stages/ProvenanceStage';
import { ChronoStage } from '../src/adapters/stages/ChronoStage';
import { ImageStage } from '../src/adapters/stages/ImageStage';

vi.mock('../src/adapters/adapterRegistry', () => ({
  tryLoadPackage: vi.fn(),
}));

import { tryLoadPackage } from '../src/adapters/adapterRegistry';

function ensureCustomElement(tagName) {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, class extends HTMLElement {});
  }
}

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
});

describe('chronoDataset pure helpers', () => {
  it('converts numeric years, BCE strings, CE strings, and undated fallbacks', () => {
    const bce196 = new Date(yearToTimestamp('196 BCE'));
    expect(bce196.getUTCFullYear()).toBe(-196);

    const numNeg = new Date(yearToTimestamp(-1350));
    expect(numNeg.getUTCFullYear()).toBe(-1350);

    const ce1802 = new Date(yearToTimestamp('Acquired in 1802'));
    expect(ce1802.getUTCFullYear()).toBe(1802);

    const fallback = new Date(yearToTimestamp(''));
    expect(fallback.getUTCFullYear()).toBe(2025);
  });

  it('synthesizes a deduplicated, chronologically sorted ChronoDataset from story beats and events', () => {
    expect(buildChronoDatasetFromStory(null)).toBeNull();
    expect(buildChronoDatasetFromStory({ id: 'empty', chapters: [] })).toBeNull();

    const story = {
      id: 'egypt',
      title: { en: 'Egyptian Stone' },
      subtitle: { en: 'Gallery Room 4' },
      timeline: {
        events: [
          {
            id: 'ev-rosetta',
            date: '196 BCE',
            year: -196,
            title: { en: 'Decree of Memphis' },
            lat: 31.4,
            lng: 30.4,
          },
          {
            id: 'ev-bm',
            date: '1802',
            year: 1802,
            title: 'British Museum',
            actor: 'George III',
            place: 'London',
            lat: 51.5194,
            lng: -0.127,
          },
        ],
      },
      chapters: [
        {
          id: 'ch-1',
          beats: [
            {
              id: 'beat-rosetta',
              title: { en: 'Rosetta Stone' },
              viewer: 'iiif',
              src: 'https://example.org/rosetta/manifest.json',
              timelineEventId: 'ev-rosetta',
              caption: { en: 'Trilingual stele' },
            },
            {
              id: 'beat-lion',
              title: 'Prudhoe Lion',
              viewer: 'glb',
              src: 'https://example.org/lion.glb',
              date: '1370 BCE',
              location: { lat: 18.5, lng: 31.8 },
            },
            {
              id: 'beat-undated-narrative',
              title: 'Intro',
              viewer: 'narrative',
              src: '',
            },
          ],
        },
      ],
    };

    const dataset = buildChronoDatasetFromStory(story);
    expect(dataset).not.toBeNull();
    expect(dataset.id).toBe('egypt-chrono');
    expect(dataset.title).toBe('Egyptian Stone');
    // ev-rosetta is deduplicated because beat-rosetta links to it; undated narrative is skipped
    expect(dataset.items.map((i) => i.id)).toEqual(['beat-lion', 'beat-rosetta', 'ev-bm']);
    expect(dataset.items[0].media.type).toBe('3d');
    expect(dataset.items[1].media.type).toBe('iiif');
    expect(dataset.items[1].location).toEqual({ lat: 31.4, lng: 30.4, zoom: 5 });
    expect(dataset.items[2].media.type).toBe('map');
    expect(dataset.items[2].summary).toBe('George III · London');
  });
});

describe('extractSketchfabUid', () => {
  it('extracts 32-char UIDs from model and embed URLs and rejects invalid URLs', () => {
    const uid = '1e03509704a3490e99a173e53b93e282';
    expect(
      extractSketchfabUid(`https://sketchfab.com/3d-models/the-rosetta-stone-${uid}`)
    ).toBe(uid);
    expect(extractSketchfabUid(`https://sketchfab.com/models/${uid}/embed`)).toBe(uid);
    expect(extractSketchfabUid('https://example.org/model.glb')).toBeNull();
    expect(extractSketchfabUid('')).toBeNull();
  });
});

describe('GlbStage lifecycle and guards', () => {
  it('renders an empty-state prompt when beat.src is blank instead of mounting empty model-url', () => {
    render(
      <GlbStage
        beat={{ id: 'b-empty', title: 'Empty 3D', src: '   ' }}
        viewState={{}}
        theme="light"
      />
    );
    expect(screen.getByText('3D Model Section')).toBeTruthy();
    expect(tryLoadPackage).not.toHaveBeenCalled();
  });

  it('renders a Sketchfab iframe for Sketchfab URLs', () => {
    const uid = '1e03509704a3490e99a173e53b93e282';
    render(
      <GlbStage
        beat={{
          id: 'b-sf',
          title: 'Rosetta Stone',
          src: `https://sketchfab.com/3d-models/the-rosetta-stone-${uid}`,
        }}
        viewState={{}}
        theme="dark"
      />
    );
    const iframe = screen.getByTitle('Rosetta Stone');
    expect(iframe.getAttribute('src')).toContain(`/models/${uid}/embed`);
    expect(iframe.getAttribute('src')).toContain('ui_theme=dark');
  });

  it('updates theme and title without remounting the custom element', async () => {
    ensureCustomElement('glb-model-viewer');
    tryLoadPackage.mockResolvedValue({ available: true, tag: 'glb-model-viewer' });

    const { container, rerender } = render(
      <GlbStage
        beat={{ id: 'b-glb', title: 'Lion', src: 'https://example.org/lion.glb' }}
        viewState={{}}
        theme="light"
      />
    );

    await waitFor(() => {
      expect(container.querySelector('glb-model-viewer')).toBeTruthy();
    });
    const mountedEl = container.querySelector('glb-model-viewer');
    expect(mountedEl.getAttribute('model-url')).toBe('https://example.org/lion.glb');
    expect(mountedEl.getAttribute('initial-theme')).toBe('light');

    rerender(
      <GlbStage
        beat={{ id: 'b-glb', title: 'Prudhoe Lion', src: 'https://example.org/lion.glb' }}
        viewState={{}}
        theme="dark"
      />
    );

    expect(container.querySelector('glb-model-viewer')).toBe(mountedEl);
    expect(mountedEl.getAttribute('theme')).toBe('dark');
    expect(mountedEl.getAttribute('title')).toBe('Prudhoe Lion');
  });
});

describe('DicomStage lifecycle and fresh viewState', () => {
  it('syncs theme/preset/layout without remounting and reads fresh sliceIndex', async () => {
    ensureCustomElement('micropasts-dicom-viewer');
    tryLoadPackage.mockResolvedValue({ available: true, tag: 'micropasts-dicom-viewer' });
    const onInteraction = vi.fn();

    const { container, rerender } = render(
      <DicomStage
        beat={{ id: 'b-ct', src: 'synthetic://amphora' }}
        viewState={{ sliceIndex: 12, preset: 'bone', mprLayout: '2x2' }}
        theme="light"
        onInteraction={onInteraction}
      />
    );

    await waitFor(() => {
      expect(container.querySelector('micropasts-dicom-viewer')).toBeTruthy();
    });
    const el = container.querySelector('micropasts-dicom-viewer');

    rerender(
      <DicomStage
        beat={{ id: 'b-ct', src: 'synthetic://amphora' }}
        viewState={{ sliceIndex: 48, preset: 'soft', mprLayout: '1x3' }}
        theme="dark"
        onInteraction={onInteraction}
      />
    );

    expect(container.querySelector('micropasts-dicom-viewer')).toBe(el);
    expect(el.getAttribute('theme')).toBe('dark');
    expect(el.getAttribute('preset')).toBe('soft');
    expect(el.getAttribute('layout')).toBe('1x3');

    el.dispatchEvent(new CustomEvent('slice-change', { detail: {} }));
    expect(onInteraction).toHaveBeenCalledWith({ sliceIndex: 48 });
  });
});

describe('LinkedArtStage and ProvenanceStage custom element cleanup', () => {
  it('removes LinkedArt custom element on unmount and syncs theme without remounting', async () => {
    ensureCustomElement('linked-art-viewer');
    tryLoadPackage.mockResolvedValue({ available: true, tag: 'linked-art-viewer', mod: null });
    const onInteraction = vi.fn();

    const { container, rerender, unmount } = render(
      <LinkedArtStage
        beat={{ id: 'b-la', src: 'https://example.org/la.json' }}
        viewState={{ selectedEntityId: 'ent-1' }}
        theme="light"
        onInteraction={onInteraction}
      />
    );

    await waitFor(() => {
      expect(container.querySelector('linked-art-viewer')).toBeTruthy();
    });
    const el = container.querySelector('linked-art-viewer');

    rerender(
      <LinkedArtStage
        beat={{ id: 'b-la', src: 'https://example.org/la.json' }}
        viewState={{ selectedEntityId: 'ent-2' }}
        theme="dark"
        onInteraction={onInteraction}
      />
    );

    expect(container.querySelector('linked-art-viewer')).toBe(el);
    expect(el.getAttribute('theme')).toBe('dark');

    fireEvent.pointerDown(el);
    expect(onInteraction).toHaveBeenCalledWith({ selectedEntityId: 'ent-2' });

    unmount();
    expect(el.isConnected).toBe(false);
  });

  it('removes Provenance custom element on unmount and syncs theme without remounting', async () => {
    ensureCustomElement('provenance-timeline');
    tryLoadPackage.mockResolvedValue({ available: true, tag: 'provenance-timeline', mod: null });

    const { container, rerender, unmount } = render(
      <ProvenanceStage
        beat={{ id: 'b-prov', src: 'https://example.org/prov.json', timelineEventId: 'ev-1' }}
        viewState={{}}
        theme="light"
      />
    );

    await waitFor(() => {
      expect(container.querySelector('provenance-timeline')).toBeTruthy();
    });
    const el = container.querySelector('provenance-timeline');

    rerender(
      <ProvenanceStage
        beat={{ id: 'b-prov', src: 'https://example.org/prov.json', timelineEventId: 'ev-1' }}
        viewState={{}}
        theme="dark"
      />
    );

    expect(container.querySelector('provenance-timeline')).toBe(el);
    expect(el.getAttribute('theme')).toBe('dark');

    unmount();
    expect(el.isConnected).toBe(false);
  });
});

describe('ChronoStage drag listener cleanup and prop sync', () => {
  it('cleans up window drag listeners on unmount and syncs theme without remounting', async () => {
    ensureCustomElement('chrono-manifest');
    tryLoadPackage.mockResolvedValue({ available: true, tag: 'chrono-manifest' });
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const { container, rerender, unmount } = render(
      <ChronoStage
        story={{ id: 's1', chapters: [] }}
        beat={{ id: 'b-chrono', src: 'https://example.org/chrono.json' }}
        viewState={{ selectedEntityId: 'item-1' }}
        theme="light"
      />
    );

    await waitFor(() => {
      expect(container.querySelector('chrono-manifest')).toBeTruthy();
    });
    const el = container.querySelector('chrono-manifest');

    rerender(
      <ChronoStage
        story={{ id: 's1', chapters: [] }}
        beat={{ id: 'b-chrono', src: 'https://example.org/chrono.json' }}
        viewState={{ selectedEntityId: 'item-2' }}
        theme="dark"
      />
    );

    expect(container.querySelector('chrono-manifest')).toBe(el);
    expect(el.getAttribute('theme')).toBe('dark');
    expect(el.getAttribute('initial-item-id')).toBe('item-2');

    // Start dragging and unmount mid-drag
    const sep = screen.getByRole('separator', { name: /Resize ChronoMap window/i });
    fireEvent.pointerDown(sep);
    unmount();

    expect(removeSpy).toHaveBeenCalledWith('pointermove', expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith('pointerup', expect.any(Function));
    removeSpy.mockRestore();
  });
});

describe('ImageStage defaults and caption behavior', () => {
  it('defaults to object-contain for uncropped exhibition photography and honors explicit cover', () => {
    const { container, rerender } = render(
      <ImageStage
        beat={{
          id: 'b-img',
          title: 'Gallery Photo',
          src: 'https://example.org/photo.jpg',
          caption: 'Uncropped view',
        }}
        viewState={{}}
      />
    );

    const img = container.querySelector('img');
    expect(img.className).toContain('object-contain');
    expect(container.querySelector('figure').className).not.toContain('select-none');

    rerender(
      <ImageStage
        beat={{
          id: 'b-img',
          title: 'Gallery Photo',
          src: 'https://example.org/photo.jpg',
          caption: 'Cropped view',
        }}
        viewState={{ imageFit: 'cover' }}
      />
    );

    expect(container.querySelector('img').className).toContain('object-cover');
  });
});
