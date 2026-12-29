import { flattenBeats, localize } from '../schema/storyManifest';

/**
 * Convert a numeric year, BCE date string (e.g. "196 BCE"), or CE date string
 * into a UTC timestamp (milliseconds since epoch) for chronological sorting.
 */
export function yearToTimestamp(yearOrDate) {
  if (typeof yearOrDate === 'number' && Number.isFinite(yearOrDate)) {
    const d = new Date(0);
    d.setUTCFullYear(yearOrDate, 0, 1);
    return d.getTime();
  }
  const str = String(yearOrDate || '');
  const bce = str.match(/(\d+)\s*BCE/i);
  if (bce) {
    const d = new Date(0);
    d.setUTCFullYear(-parseInt(bce[1], 10), 0, 1);
    return d.getTime();
  }
  const yr = str.match(/(\d{3,4})/);
  if (yr) {
    const d = new Date(0);
    d.setUTCFullYear(parseInt(yr[1], 10), 0, 1);
    return d.getTime();
  }
  return Date.UTC(2025, 0, 1);
}

/**
 * Synthesize a ChronoDataset conforming to @micropasts/chrono-manifest's specification
 * from the active story's beats (IIIF, 3D GLB, Linked Art) and timeline events.
 */
export function buildChronoDatasetFromStory(story) {
  if (!story) return null;
  const beats = flattenBeats(story);
  const events = story.timeline?.events || [];
  const eventsById = new Map(events.map((e) => [e.id, e]));
  const coveredEventIds = new Set();

  const items = [];

  // 1. Include all beats that have a date (directly or via timelineEventId) or media
  beats.forEach((b) => {
    const evt = b.timelineEventId ? eventsById.get(b.timelineEventId) : null;
    const dateLabel = b.date || evt?.date || '';
    const lat = Number.isFinite(b.location?.lat) ? b.location.lat : evt?.lat;
    const lng = Number.isFinite(b.location?.lng) ? b.location.lng : evt?.lng;

    let mediaType = 'map';
    if (b.viewer === 'iiif' && b.src) mediaType = 'iiif';
    else if (b.viewer === 'glb' && b.src) mediaType = '3d';
    else if (b.viewer === 'linked-art' && (b.src || b.data)) mediaType = 'linked-art';

    if (!dateLabel && mediaType === 'map') return;
    if (evt?.id) coveredEventIds.add(evt.id);

    items.push({
      id: b.id,
      title: localize(b.title),
      displayDate: dateLabel || 'Undated',
      start: yearToTimestamp(b.date || (evt?.year ?? evt?.date)),
      summary: localize(b.caption) || localize(b.narrative).slice(0, 220) || '',
      location:
        Number.isFinite(lat) && Number.isFinite(lng)
          ? { lat, lng, zoom: 5 }
          : undefined,
      media: {
        type: mediaType,
        sourceUrl: b.src || b.data?.id || '',
      },
      raw: b.data || undefined,
    });
  });

  // 2. Include all remaining dated timeline events (with or without geolocation)
  events.forEach((evt) => {
    if (!evt?.date || coveredEventIds.has(evt.id)) return;
    items.push({
      id: evt.id,
      title: localize(evt.title) || evt.id,
      displayDate: evt.date,
      start: yearToTimestamp(evt.year ?? evt.date),
      summary: [evt.actor, evt.place].filter(Boolean).join(' · '),
      location:
        Number.isFinite(evt.lat) && Number.isFinite(evt.lng)
          ? { lat: evt.lat, lng: evt.lng, zoom: 5 }
          : undefined,
      media: {
        type: 'map',
        sourceUrl: '',
      },
      raw: evt,
    });
  });

  if (items.length === 0) return null;
  items.sort((a, b) => a.start - b.start);

  return {
    id: `${story.id || 'story'}-chrono`,
    title: localize(story.title) || 'Story ChronoManifest',
    subtitle: localize(story.subtitle) || 'Synchronized spatio-temporal resources',
    format: 'mixed',
    items,
  };
}
