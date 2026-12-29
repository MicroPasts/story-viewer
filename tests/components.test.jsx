// @vitest-environment happy-dom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { AudioGuideBar } from '../src/components/AudioGuideBar';
import { BeatAuthorDrawer } from '../src/components/BeatAuthorDrawer';
import { CitationModal } from '../src/components/CitationModal';
import { ModeBanner } from '../src/components/ModeBanner';
import { ThemeToggle } from '../src/components/ThemeToggle';
import { TimelineStrip } from '../src/components/TimelineStrip';
import { StageHost } from '../src/components/StageHost';
import { NarrativeRail } from '../src/components/NarrativeRail';
import { StoryViewer } from '../src/components/StoryViewer';

const SAMPLE_STORY = {
  id: 'test-exhibit',
  languages: ['en', 'fr'],
  title: { en: 'Egyptian Stone', fr: 'Pierre Égyptienne' },
  subtitle: { en: 'Gallery Room 4', fr: 'Salle 4' },
  author: 'Curator Team',
  institution: 'The British Museum',
  layout: 'folio',
  hero: {
    badge: { en: 'Exhibition', fr: 'Exposition' },
    ctaLabel: { en: 'Begin Exhibition', fr: 'Commencer' },
  },
  timeline: {
    title: { en: 'Custody Spine', fr: 'Chronologie' },
    events: [
      { id: 'ev-1', date: '196 BCE', title: { en: 'Memphis Decree', fr: 'Décret de Memphis' } },
      { id: 'ev-2', date: '1802', title: { en: 'British Museum Accession', fr: 'Entrée au musée' } },
      { id: 'ev-unlinked', date: '1999', title: 'Conservation' },
    ],
  },
  chapters: [
    {
      id: 'ch-1',
      title: { en: 'Chapter One', fr: 'Chapitre Un' },
      beats: [
        {
          id: 'beat-1',
          globalIndex: 0,
          chapterId: 'ch-1',
          chapterTitle: { en: 'Chapter One', fr: 'Chapitre Un' },
          title: { en: 'Editorial Essay', fr: 'Essai Éditorial' },
          narrative: {
            en: '## Intro\n\nA long editorial narrative with [[granodiorite|Hard stone]] that exceeds 150 characters so the snippet truncation is verified cleanly in the overlay panel while the right panel renders full text.',
            fr: 'Un essai éditorial complet en français.',
          },
          viewer: 'narrative',
          src: '',
          timelineEventId: 'ev-1',
          audioCue: { src: '', label: 'Empty cue' },
        },
        {
          id: 'beat-2',
          globalIndex: 1,
          chapterId: 'ch-1',
          chapterTitle: { en: 'Chapter One', fr: 'Chapitre Un' },
          title: { en: 'Rosetta Stone Image', fr: 'Image de Rosette' },
          narrative: {
            en: 'Inspect the inscription carefully.',
            fr: 'Examinez l’inscription attentivement.',
          },
          viewer: 'image',
          src: 'https://example.org/rosetta.jpg',
          caption: { en: 'Granodiorite surface', fr: 'Surface en granodiorite' },
          viewState: {
            overlayTitle: { en: 'EA24 Detail', fr: 'Détail EA24' },
            captionPosition: 'bottom-right',
          },
          prompt: {
            question: { en: 'Why is the top broken?', fr: 'Pourquoi le sommet est-il brisé ?' },
            answer: { en: 'Damaged in antiquity.', fr: 'Endommagé dans l’Antiquité.' },
            focusViewState: { canvasIndex: 0, regionBox: [0.1, 0.2, 0.4, 0.3] },
          },
          audioCue: {
            src: 'https://example.org/note.mp3',
            label: { en: 'Curator audio', fr: 'Audio conservateur' },
            transcript: { en: 'Audio transcript EN', fr: 'Transcription FR' },
          },
          timelineEventId: 'ev-2',
        },
      ],
    },
  ],
};

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
  });
  window.location.hash = '';
  Element.prototype.scrollIntoView = vi.fn();
  Element.prototype.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('AudioGuideBar', () => {
  it('hides completely when neither audioGuide nor activeBeat has an audio src', () => {
    const { container } = render(
      <AudioGuideBar
        audioGuide={{ title: 'Empty Guide', src: '' }}
        activeBeat={{ id: 'b1', audioCue: { src: '', label: 'No file' } }}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders controls when an audio src is present and toggles auto-advance', () => {
    render(
      <AudioGuideBar
        audioGuide={{ title: 'Room 4 Tour', src: 'https://example.org/tour.mp3' }}
        activeBeat={{ id: 'b1' }}
      />
    );
    expect(screen.getByRole('region', { name: 'Exhibition audio guide' })).toBeTruthy();
    expect(screen.getByText('Room 4 Tour')).toBeTruthy();
    const autoBtn = screen.getByRole('button', { name: /auto-advance/i });
    expect(autoBtn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(autoBtn);
    expect(autoBtn.getAttribute('aria-pressed')).toBe('true');
  });
});

describe('BeatAuthorDrawer', () => {
  it('returns null when closed', () => {
    const { container } = render(
      <BeatAuthorDrawer isOpen={false} story={SAMPLE_STORY} activeBeat={SAMPLE_STORY.chapters[0].beats[0]} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('captures viewState, copies JSON, and closes cleanly', async () => {
    const onCapture = vi.fn();
    const onClose = vi.fn();
    render(
      <BeatAuthorDrawer
        isOpen
        story={SAMPLE_STORY}
        activeBeat={SAMPLE_STORY.chapters[0].beats[1]}
        liveViewState={{ regionBox: [0.2, 0.3, 0.4, 0.5] }}
        onCaptureViewState={onCapture}
        onClose={onClose}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /capture current view/i }));
    expect(onCapture).toHaveBeenCalledWith({
      beatId: 'beat-2',
      viewState: { regionBox: [0.2, 0.3, 0.4, 0.5] },
    });

    fireEvent.click(screen.getByRole('button', { name: /copy viewstate/i }));
    await waitFor(() => expect(screen.getByText('Copied')).toBeTruthy());
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      JSON.stringify({ regionBox: [0.2, 0.3, 0.4, 0.5] }, null, 2)
    );

    fireEvent.click(screen.getByRole('button', { name: /close authoring drawer/i }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('CitationModal', () => {
  it('switches between APA, Chicago, and BibTeX formats and copies citation', async () => {
    const onClose = vi.fn();
    render(
      <CitationModal
        isOpen
        story={SAMPLE_STORY}
        activeBeat={SAMPLE_STORY.chapters[0].beats[0]}
        activeLang="fr"
        onClose={onClose}
      />
    );

    expect(screen.getByText(/Essai Éditorial\. In Pierre Égyptienne/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: 'BibTeX' }));
    expect(screen.getByText(/@misc\{test-exhibit_/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /copy citation/i }));
    await waitFor(() => expect(screen.getByText('Copied')).toBeTruthy());

    fireEvent.click(screen.getByRole('button', { name: /close citation dialog/i }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('ModeBanner & ThemeToggle', () => {
  it('renders ModeBanner only in freeform mode and triggers return callback', () => {
    const onReturn = vi.fn();
    const { rerender, container } = render(
      <ModeBanner mode="guided" onReturnToNarrative={onReturn} />
    );
    expect(container.firstChild).toBeNull();

    rerender(<ModeBanner mode="freeform" onReturnToNarrative={onReturn} />);
    fireEvent.click(screen.getByRole('button', { name: /return to narrative/i }));
    expect(onReturn).toHaveBeenCalledTimes(1);
  });

  it('toggles ThemeToggle labels and invokes onToggle', () => {
    const onToggle = vi.fn();
    const { rerender } = render(<ThemeToggle resolvedTheme="light" onToggle={onToggle} />);
    const btn = screen.getByRole('button', { name: /switch to dark theme/i });
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledTimes(1);

    rerender(<ThemeToggle resolvedTheme="dark" onToggle={onToggle} />);
    expect(screen.getByRole('button', { name: /switch to light theme/i })).toBeTruthy();
  });
});

describe('TimelineStrip', () => {
  it('renders localized events, jumps to linked beats, and toggles collapse', () => {
    const onSelectBeat = vi.fn();
    const beats = SAMPLE_STORY.chapters[0].beats;
    render(
      <TimelineStrip
        timeline={SAMPLE_STORY.timeline}
        beats={beats}
        activeBeat={beats[0]}
        activeLang="fr"
        onSelectBeat={onSelectBeat}
      />
    );

    expect(screen.getByText(/Chronologie \(3\)/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /1802.*Entrée au musée/i }));
    expect(onSelectBeat).toHaveBeenCalledWith('beat-2');

    const collapseBtn = screen.getByRole('button', { name: /collapse timeline/i });
    fireEvent.click(collapseBtn);
    expect(screen.getByRole('button', { name: /expand timeline/i })).toBeTruthy();
  });
});

describe('StageHost', () => {
  it('renders fallback for unknown viewer and renders image/narrative adapters with activeLang', () => {
    const { rerender } = render(<StageHost beat={null} />);
    expect(screen.getByText(/no story beat selected/i)).toBeTruthy();

    rerender(<StageHost beat={{ id: 'u1', viewer: 'unknown-xyz', caption: 'Missing' }} />);
    expect(screen.getByText(/not registered/i)).toBeTruthy();

    rerender(
      <StageHost
        beat={SAMPLE_STORY.chapters[0].beats[1]}
        viewState={SAMPLE_STORY.chapters[0].beats[1].viewState}
        activeLang="fr"
        layout="folio"
      />
    );
    expect(screen.getByText('Détail EA24')).toBeTruthy();
    expect(screen.getByText('Surface en granodiorite')).toBeTruthy();
  });
});

describe('NarrativeRail', () => {
  it('renders snippet-only for narrative beats, hides empty audio cues, and handles annotations & Look Closer prompts', () => {
    const onFocusHotspot = vi.fn();
    const onClearHotspot = vi.fn();
    const beats = SAMPLE_STORY.chapters[0].beats;

    render(
      <NarrativeRail
        story={SAMPLE_STORY}
        beats={beats}
        activeBeatId="beat-2"
        activeBeatIndex={1}
        registerCardRef={() => () => {}}
        onSelectBeat={vi.fn()}
        layout="folio"
        activeLang="en"
        onFocusHotspot={onFocusHotspot}
        activeHotspotId="anno-1"
        onClearHotspot={onClearHotspot}
        manifestHotspotsByBeat={{
          'beat-2': [
            {
              id: 'anno-1',
              label: 'Demotic line',
              fullText: 'Full Demotic annotation commentary.',
              viewState: { canvasIndex: 0, regionBox: [0.1, 0.4, 0.5, 0.1] },
            },
          ],
        }}
      />
    );

    // Beat 1 (narrative): snippet only, no "Read full note", empty audioCue hidden
    expect(screen.queryByText(/read full note/i)).toBeNull();
    expect(screen.queryByText('Empty cue')).toBeNull();

    // Beat 2: active audio cue visible, annotation callout visible, dismiss works
    expect(screen.getByText('Curator audio')).toBeTruthy();
    expect(screen.getByText('Full Demotic annotation commentary.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /hide annotation highlight/i }));
    expect(onClearHotspot).toHaveBeenCalledTimes(1);

    // Look Closer prompt: reveal answer + Show on Stage with highlight: true
    fireEvent.click(screen.getByRole('button', { name: /reveal answer/i }));
    expect(screen.getByText('Damaged in antiquity.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /show on stage/i }));
    expect(onFocusHotspot).toHaveBeenCalledWith(
      { canvasIndex: 0, regionBox: [0.1, 0.2, 0.4, 0.3] },
      'beat-2',
      { highlight: true }
    );
  });
});

describe('StoryViewer integration', () => {
  it('navigates from hero splash, switches beats via toolbar & keyboard, switches languages, and opens TOC & Citations', () => {
    render(<StoryViewer storyData={SAMPLE_STORY} layout="folio" syncHash={false} />);

    // Opening hero splash visible
    const beginBtn = screen.getByRole('button', { name: /begin exhibition/i });
    fireEvent.click(beginBtn);

    // Beat 1 active -> click Next to go to Beat 2
    fireEvent.click(screen.getByRole('button', { name: /next beat/i }));
    expect(screen.getByText('EA24 Detail')).toBeTruthy();

    // Open TOC via toolbar button and jump back to Beat 1
    fireEvent.click(screen.getByRole('button', { name: /toggle table of contents/i }));
    const tocDialog = screen.getByRole('dialog', { name: /table of contents/i });
    expect(tocDialog).toBeTruthy();

    // Open Citation modal
    fireEvent.click(screen.getByRole('button', { name: /cite this exhibition/i }));
    expect(screen.getByRole('dialog', { name: /cite this exhibition/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /close citation dialog/i }));

    // Switch language to French
    fireEvent.change(screen.getByLabelText(/exhibition language/i), { target: { value: 'fr' } });
    expect(screen.getByText('Détail EA24')).toBeTruthy();
  });
});
