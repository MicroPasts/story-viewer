import { describe, it, expect } from 'vitest';
import {
  formatTime,
  padBeatNumber,
  buildBeatPermalink,
  buildCitations,
  applyViewStateToStory,
  toPlainSnippet,
  findLinkedBeat,
  resolveActiveTimelineEvent,
} from '../src/utils/viewerHelpers';

describe('viewerHelpers', () => {
  it('formats audio durations into M:SS', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(7)).toBe('0:07');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(125.9)).toBe('2:05');
    expect(formatTime(-5)).toBe('0:00');
    expect(formatTime(NaN)).toBe('0:00');
  });

  it('zero-pads 1-based beat indices', () => {
    expect(padBeatNumber(0)).toBe('01');
    expect(padBeatNumber(8)).toBe('09');
    expect(padBeatNumber(11)).toBe('12');
    expect(padBeatNumber(-3)).toBe('01');
  });

  it('builds beat permalinks with encoded beat IDs', () => {
    expect(buildBeatPermalink('beat-1', 'https://example.org/exhibit')).toBe(
      'https://example.org/exhibit#beat=beat-1'
    );
    expect(buildBeatPermalink('plate 2/a', 'https://example.org/exhibit')).toBe(
      'https://example.org/exhibit#beat=plate%202%2Fa'
    );
    expect(buildBeatPermalink('', 'https://example.org/exhibit')).toBe(
      'https://example.org/exhibit'
    );
  });

  it('generates localized APA, Chicago, and BibTeX citations', () => {
    const story = {
      id: 'bm-egypt 2026!',
      title: { en: 'Kingship & Stone', fr: 'Royauté et pierre' },
      author: 'Department of Egypt',
      institution: 'The British Museum',
    };
    const beat = {
      id: 'beat-ea24',
      title: { en: 'Rosetta Stone', fr: 'Pierre de Rosette' },
    };

    const fr = buildCitations(story, beat, 'fr', {
      year: 2026,
      baseUrl: 'https://example.org/demo.html',
    });
    expect(fr.permalink).toBe('https://example.org/demo.html#beat=beat-ea24');
    expect(fr.apa).toContain('Pierre de Rosette. In Royauté et pierre.');
    expect(fr.chicago).toContain('"Pierre de Rosette." In Royauté et pierre.');
    expect(fr.bibtex).toContain('@misc{bm-egypt_2026__2026,');
    expect(fr.bibtex).toContain('url = {https://example.org/demo.html#beat=beat-ea24}');
  });

  it('applies a captured viewState to the matching beat without mutating the original story', () => {
    const story = {
      id: 's1',
      chapters: [
        {
          id: 'ch-1',
          beats: [
            { id: 'b-1', viewState: { zoom: 1 } },
            { id: 'b-2', viewState: { zoom: 2 } },
          ],
        },
      ],
    };
    const updated = applyViewStateToStory(story, 'b-2', { regionBox: [0.1, 0.2, 0.3, 0.4] });
    expect(updated.chapters[0].beats[1].viewState).toEqual({
      regionBox: [0.1, 0.2, 0.3, 0.4],
    });
    expect(story.chapters[0].beats[1].viewState).toEqual({ zoom: 2 });
    expect(applyViewStateToStory(null, 'b-1', {})).toBeNull();
  });

  it('strips Markdown and glossary syntax into concise plain-text snippets', () => {
    const md =
      '## Heading\n\nCarved from [[granodiorite|Hard rock]] with **bold** and [links](https://example.org).\n> A quote.';
    expect(toPlainSnippet(md, 200)).toBe(
      'Heading Carved from granodiorite with bold and links. A quote.'
    );
    const short = toPlainSnippet(md, 30);
    expect(short.endsWith('…')).toBe(true);
    expect(short.length).toBeLessThanOrEqual(31);
  });

  it('matches timeline events to linked beats and resolves the active event', () => {
    const beats = [
      { id: 'b-1', timelineEventId: 'ev-1', viewState: {} },
      { id: 'b-2', viewState: { selectedEntityId: 'ev-2' } },
    ];
    const timeline = {
      title: 'Custody',
      events: [
        { id: 'ev-1', date: '196 BCE', title: 'Carved' },
        { id: 'ev-2', date: '1802', title: 'Accessioned' },
      ],
    };

    expect(findLinkedBeat(beats, 'ev-1')?.id).toBe('b-1');
    expect(findLinkedBeat(beats, 'ev-2')?.id).toBe('b-2');
    expect(findLinkedBeat(beats, 'ev-999')).toBeNull();

    expect(resolveActiveTimelineEvent(timeline, beats[1])).toEqual({
      activeEventId: 'ev-2',
      activeEvent: timeline.events[1],
    });
    expect(resolveActiveTimelineEvent({ events: [] }, beats[0])).toEqual({
      activeEventId: null,
      activeEvent: null,
    });
  });
});
