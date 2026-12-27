import { describe, it, expect } from 'vitest';
import {
  validateStoryManifest,
  normalizeStoryManifest,
  normalizeViewState,
  normalizeThemeVars,
  flattenBeats,
  getLangText,
  setLangText,
} from '../src/schema/storyManifest';
import { DEMO_STORY } from '../src/utils/demoStory';
import { STORY_TEMPLATES } from '../site/utils/storyTemplates';
import { getAdapter, registerAdapter, hasAdapter } from '../src/adapters/adapterRegistry';
import { extractSketchfabUid } from '../src/adapters/stages/GlbStage';

describe('storyManifest schema', () => {
  it('validates and normalizes DEMO_STORY (British Museum Egyptian archaeology)', () => {
    const res = validateStoryManifest(DEMO_STORY);
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);

    const normalized = normalizeStoryManifest(DEMO_STORY);
    expect(normalized.id).toBe('story-bm-egyptian-archaeology');
    expect(normalized.institution.length).toBeGreaterThan(0);
    expect(normalized.chapters.length).toBeGreaterThanOrEqual(4);

    const beats = flattenBeats(normalized);
    expect(beats.length).toBeGreaterThanOrEqual(11);
    expect(beats[0].globalIndex).toBe(0);
    expect(beats.some((b) => b.viewer === 'rti')).toBe(false);
    expect(beats.filter((b) => b.viewer === 'glb').length).toBeGreaterThanOrEqual(1);
    expect(beats.filter((b) => b.viewer === 'iiif').length).toBeGreaterThanOrEqual(1);
  });

  it('validates all multi-step story templates', () => {
    expect(STORY_TEMPLATES.length).toBeGreaterThanOrEqual(4);
    for (const tpl of STORY_TEMPLATES) {
      const res = validateStoryManifest(tpl.story);
      expect(res.valid).toBe(true);
      const normalized = normalizeStoryManifest(tpl.story);
      expect(normalized.chapters.length).toBeGreaterThanOrEqual(3);
      expect(flattenBeats(normalized).length).toBeGreaterThanOrEqual(5);
    }
  });

  it('rejects invalid manifests', () => {
    const res = validateStoryManifest({ title: 'Empty' });
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it('reads and updates multilingual field values with getLangText / setLangText', () => {
    expect(getLangText('Hello', 'en', 'en')).toBe('Hello');
    expect(getLangText('Hello', 'fr', 'en')).toBe('');
    const promoted = setLangText('Hello', 'fr', 'Bonjour', ['en', 'fr']);
    expect(promoted).toEqual({ en: 'Hello', fr: 'Bonjour' });
    expect(getLangText(promoted, 'fr', 'en')).toBe('Bonjour');
    expect(setLangText('Single', 'en', 'Updated', ['en'])).toBe('Updated');
  });

  it('sanitizes --sv-* themeVars and rejects unsafe keys or CSS injection values', () => {
    const clean = normalizeThemeVars({
      '--sv-accent': '#7c2d12',
      '--sv-font-heading': "'Georgia', serif",
      '--sv-radius': '0.25rem',
      'background-color': 'red',
      '--other-var': '#000',
      '--sv-bg': 'url(https://evil.example/x.png)',
      '--sv-text': '#000; position: fixed',
      '--sv-border': '{ color: red }',
    });
    expect(clean).toEqual({
      '--sv-accent': '#7c2d12',
      '--sv-font-heading': "'Georgia', serif",
      '--sv-radius': '0.25rem',
    });
  });

  it('normalizes canonical viewState fields', () => {
    const vs = normalizeViewState({
      regionBox: [0.1, 0.2, 0.5, 1.5],
      canvasIndex: '2',
      layerOpacity: 0.85,
      mmPerUnit: '1000',
      measureUnit: 'cm',
      paged: 1,
      badge: 'SPZ',
      camera: { position: ['1', '2', '3'], target: [0, 0, 0], fov: '45' },
    });
    expect(vs.regionBox).toEqual([0.1, 0.2, 0.5, 1]);
    expect(vs.canvasIndex).toBe(2);
    expect(vs.camera.fov).toBe(45);
    expect(vs.mmPerUnit).toBe(1000);
    expect(vs.measureUnit).toBe('cm');
    expect(vs.paged).toBe(true);
    expect(vs.badge).toBe('SPZ');
  });
});

describe('adapterRegistry', () => {
  it('registers built-in @micropasts/* adapters', () => {
    expect(hasAdapter('iiif')).toBe(true);
    expect(hasAdapter('glb')).toBe(true);
    expect(hasAdapter('linked-art')).toBe(true);
    expect(hasAdapter('provenance')).toBe(true);
    expect(hasAdapter('chrono')).toBe(true);
    expect(hasAdapter('dicom')).toBe(true);
    expect(hasAdapter('rti')).toBe(true);
    expect(hasAdapter('narrative')).toBe(true);
    expect(hasAdapter('compare')).toBe(true);
    expect(hasAdapter('image')).toBe(true);
    expect(hasAdapter('splat')).toBe(true);
  });

  it('extracts Sketchfab UIDs and returns null for .glb URLs', () => {
    expect(
      extractSketchfabUid(
        'https://sketchfab.com/3d-models/the-rosetta-stone-1e03509704a3490e99a173e53b93e282'
      )
    ).toBe('1e03509704a3490e99a173e53b93e282');
    expect(
      extractSketchfabUid(
        'https://sketchfab.com/models/9ce750612c4e47daa11b5ce4656ad58e/embed'
      )
    ).toBe('9ce750612c4e47daa11b5ce4656ad58e');
    expect(extractSketchfabUid('https://example.org/model.glb')).toBeNull();
  });

  it('allows custom adapter registration', () => {
    registerAdapter('custom-map', {
      label: 'Map',
      render: () => null,
    });
    expect(getAdapter('custom-map')?.label).toBe('Map');
  });
});
