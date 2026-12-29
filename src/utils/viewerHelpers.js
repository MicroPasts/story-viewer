import { localize } from '../schema/storyManifest';

/**
 * Format seconds into M:SS display string.
 */
export function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/**
 * Zero-pad a 1-based beat or plate number (e.g. 0 -> "01").
 */
export function padBeatNumber(zeroBasedIndex) {
  const n = Math.max(0, Number(zeroBasedIndex) || 0) + 1;
  return String(n).padStart(2, '0');
}

/**
 * Build a shareable permalink pointing to a specific beat ID.
 */
export function buildBeatPermalink(beatId, baseUrl) {
  const resolvedBase =
    baseUrl ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://micropasts.org');
  return beatId ? `${resolvedBase}#beat=${encodeURIComponent(beatId)}` : resolvedBase;
}

/**
 * Generate APA, Chicago, and BibTeX citation strings for a story and optional active beat.
 */
export function buildCitations(
  story,
  activeBeat = null,
  activeLang = 'en',
  { year = new Date().getFullYear(), baseUrl } = {}
) {
  const title = localize(story?.title, activeLang) || 'Untitled Exhibition';
  const beatTitle = activeBeat ? localize(activeBeat.title, activeLang) : '';
  const author = story?.author || story?.institution || 'MicroPasts Contributors';
  const institution = story?.institution || 'Digital Heritage Archive';
  const permalink = buildBeatPermalink(activeBeat?.id, baseUrl);
  const bibKey = `${(story?.id || 'exhibition').replace(/[^a-zA-Z0-9_-]/g, '_')}_${year}`;

  return {
    permalink,
    apa: `${author}. (${year}). ${beatTitle ? `${beatTitle}. In ` : ''}${title}. ${institution}. ${permalink}`,
    chicago: `${author}. "${beatTitle || title}." In ${title}. ${institution}, ${year}. ${permalink}.`,
    bibtex: `@misc{${bibKey},\n  author = {${author}},\n  title = {${beatTitle ? `${beatTitle} — ${title}` : title}},\n  howpublished = {${institution}},\n  year = {${year}},\n  url = {${permalink}}\n}`,
  };
}

/**
 * Return a shallow-cloned story with a single beat's viewState updated.
 */
export function applyViewStateToStory(story, beatId, viewState) {
  if (!story || !Array.isArray(story.chapters)) return null;
  return {
    ...story,
    chapters: story.chapters.map((ch) => ({
      ...ch,
      beats: (ch.beats || []).map((b) => (b.id === beatId ? { ...b, viewState } : b)),
    })),
  };
}

/**
 * Trigger a browser JSON file download.
 */
export function downloadJsonFile(data, filename = 'story.json') {
  if (!data || typeof document === 'undefined' || typeof URL === 'undefined') return false;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  return true;
}

/**
 * Strip Markdown & inline glossary syntax into a clean plain-text snippet.
 */
export function toPlainSnippet(markdown, maxLen = 145) {
  const plain = String(markdown || '')
    .replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s*/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}…`;
}

/**
 * Find the beat linked to a timeline event ID.
 */
export function findLinkedBeat(beats, eventId) {
  if (!Array.isArray(beats) || !eventId) return null;
  return (
    beats.find((b) => b.timelineEventId === eventId || b.viewState?.selectedEntityId === eventId) ||
    null
  );
}

/**
 * Resolve the active timeline event ID and event object for the current beat.
 */
export function resolveActiveTimelineEvent(timeline, activeBeat) {
  const events = timeline?.events;
  if (!Array.isArray(events) || events.length === 0) {
    return { activeEventId: null, activeEvent: null };
  }
  const activeEventId = activeBeat?.timelineEventId || activeBeat?.viewState?.selectedEntityId || null;
  const activeEvent = events.find((e) => e.id === activeEventId) || events[0];
  return { activeEventId, activeEvent };
}
