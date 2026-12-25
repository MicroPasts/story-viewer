import { describe, it, expect } from 'vitest';
import {
  extractIiifHotspots,
  getCanvasMeta,
  toPixelFocusRegion,
} from '../src/adapters/stages/IIIFStage';
import { normalizeStoryManifest } from '../src/schema/storyManifest';

describe('IIIFStage annotation extraction and region focus', () => {
  it('extracts hotspots from ParsedManifest canvases (xywh and polygon)', () => {
    const parsed = {
      canvases: [
        {
          id: 'https://example.org/canvas/1',
          canvasWidth: 1000,
          canvasHeight: 2000,
          annotations: [
            {
              id: 'anno-1',
              text: '<b>Demotic</b> register',
              xywh: [100, 500, 400, 200],
            },
            {
              id: 'anno-2',
              text: 'Greek cartouche',
              polygon: [
                [200, 1000],
                [600, 1000],
                [600, 1400],
                [200, 1400],
              ],
            },
          ],
        },
      ],
    };

    const hotspots = extractIiifHotspots(parsed);
    expect(hotspots).toHaveLength(2);
    expect(hotspots[0].label).toBe('Demotic register');
    expect(hotspots[0].viewState).toEqual({
      canvasIndex: 0,
      regionBox: [0.1, 0.25, 0.4, 0.1],
    });
    expect(hotspots[1].viewState).toEqual({
      canvasIndex: 0,
      regionBox: [0.2, 0.5, 0.4, 0.2],
    });
  });

  it('extracts hotspots from raw IIIF v3 SpecificResource and percent fragments', () => {
    const rawV3 = {
      items: [
        {
          id: 'https://example.org/canvas/1',
          width: 2000,
          height: 1000,
          annotations: [
            {
              type: 'AnnotationPage',
              items: [
                {
                  id: 'a1',
                  body: { type: 'TextualBody', value: 'Royal decree' },
                  target: {
                    type: 'SpecificResource',
                    source: 'https://example.org/canvas/1',
                    selector: {
                      type: 'FragmentSelector',
                      value: 'xywh=200,100,400,250',
                    },
                  },
                },
                {
                  id: 'a2',
                  body: [{ type: 'TextualBody', value: 'Margin gloss' }],
                  target: 'https://example.org/canvas/1#xywh=percent:10,20,30,40',
                },
              ],
            },
          ],
        },
      ],
    };

    const hotspots = extractIiifHotspots(rawV3);
    expect(hotspots).toHaveLength(2);
    expect(hotspots[0].label).toBe('Royal decree');
    expect(hotspots[0].viewState.regionBox).toEqual([0.1, 0.1, 0.2, 0.25]);
    expect(hotspots[1].label).toBe('Margin gloss');
    expect(hotspots[1].viewState.regionBox).toEqual([0.1, 0.2, 0.3, 0.4]);
  });

  it('extracts canvas dimensions and converts regionBox to pixel focusRegion', () => {
    const meta = getCanvasMeta({
      canvases: [{ id: 'c1', canvasWidth: 4000, canvasHeight: 3000 }],
    });
    expect(meta).toEqual([{ id: 'c1', width: 4000, height: 3000 }]);
    expect(toPixelFocusRegion([0.25, 0.5, 0.5, 0.25], meta[0])).toEqual([1000, 1500, 2000, 750]);
  });

  it('preserves beat prompt with focusViewState even when question is empty', () => {
    const normalized = normalizeStoryManifest({
      title: 'Test Story',
      chapters: [
        {
          id: 'ch-1',
          title: 'Chapter 1',
          beats: [
            {
              id: 'b-1',
              title: 'IIIF Beat',
              viewer: 'iiif',
              src: 'https://example.org/manifest.json',
              prompt: {
                question: '',
                answer: 'Look at the inscription.',
                focusViewState: { regionBox: [0.2, 0.3, 0.4, 0.2], canvasIndex: 0 },
              },
            },
          ],
        },
      ],
    });

    expect(normalized.chapters[0].beats[0].prompt).toEqual({
      question: '',
      hint: '',
      answer: 'Look at the inscription.',
      focusViewState: { regionBox: [0.2, 0.3, 0.4, 0.2], canvasIndex: 0 },
    });
  });
});
