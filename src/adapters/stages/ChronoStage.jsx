import React, { useEffect, useMemo, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { flattenBeats, localize } from '../../schema/storyManifest';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

function yearToTimestamp(yearOrDate) {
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
function buildChronoDatasetFromStory(story) {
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
      summary: b.caption || localize(b.narrative).slice(0, 220) || '',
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
      title: evt.title || evt.id,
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

export function ChronoStage({ story, beat, viewState, theme, onInteraction }) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);
  const elRef = useRef(null);
  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null });
  const [mapWidthPct, setMapWidthPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [timelineCollapsed, setTimelineCollapsed] = useState(false);

  const synthesizedDataset = useMemo(() => buildChronoDatasetFromStory(story), [story]);

  const applyMapWidthStyle = (el, pct, hideTimeline) => {
    const root = el?.shadowRoot || el;
    if (!root) return;
    let style = root.querySelector?.('#story-viewer-chrono-layout');
    if (!style) {
      style = document.createElement('style');
      style.id = 'story-viewer-chrono-layout';
      root.appendChild(style);
    }
    style.textContent = `
      @media (min-width: 1024px) {
        .lg\\:grid-cols-12 { grid-template-columns: ${pct}% ${100 - pct}% !important; }
        .lg\\:grid-cols-12 > .lg\\:col-span-5,
        .lg\\:grid-cols-12 > .lg\\:col-span-6,
        .lg\\:grid-cols-12 > .lg\\:col-span-7 { grid-column: auto !important; }
      }
      @media (max-width: 767px) {
        .maplibregl-map { min-height: 260px !important; }
      }
      ${
        hideTimeline
          ? `[data-chrono-timeline], .chrono-timeline, footer, [aria-label*="timeline" i], [aria-label*="Timeline" i] { display: none !important; }`
          : ''
      }
    `;
    window.dispatchEvent(new Event('resize'));
  };

  useEffect(() => {
    if (elRef.current) {
      applyMapWidthStyle(elRef.current, mapWidthPct, timelineCollapsed);
    }
  }, [mapWidthPct, timelineCollapsed]);

  const handleStartDrag = (e) => {
    e.preventDefault();
    setDragging(true);
    const onMove = (ev) => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const rawPct = ((clientX - rect.left) / rect.width) * 100;
      setMapWidthPct(Math.round(Math.max(35, Math.min(85, rawPct))));
    };
    const onUp = () => {
      setDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.dispatchEvent(new Event('resize'));
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/chrono-manifest/web-component', 'chrono-manifest').then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    if (beat.src) {
      el.setAttribute('initial-url', beat.src);
    } else if (beat.data || synthesizedDataset) {
      el.initialData = beat.data || synthesizedDataset;
    }
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (viewState.selectedEntityId) {
      el.setAttribute('initial-item-id', viewState.selectedEntityId);
    }
    el.setAttribute('show-ingest', 'false');
    el.setAttribute('show-theme-toggle', 'false');
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.minHeight = '360px';
    el.style.display = 'block';

    const onPointer = () => {
      onInteraction?.({ selectedEntityId: viewState.selectedEntityId || beat.id });
    };
    el.addEventListener('pointerdown', onPointer);
    const host = containerRef.current;
    elRef.current = el;
    host.appendChild(el);

    const timer = setTimeout(() => applyMapWidthStyle(el, mapWidthPct, timelineCollapsed), 120);

    return () => {
      clearTimeout(timer);
      elRef.current = null;
      el.removeEventListener('pointerdown', onPointer);
      queueMicrotask(() => {
        if (el.parentNode === host) host.removeChild(el);
      });
    };
  }, [pkgState, beat.src, beat.data, synthesizedDataset, theme, viewState.selectedEntityId]);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/chrono-manifest…
      </div>
    );
  }

  if (pkgState.available && pkgState.tag) {
    return (
      <div className="w-full h-full flex flex-col bg-slate-50">
        {/* Non-overlapping ChronoMap control strip */}
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-white border-b border-slate-200 text-xs shrink-0">
          <span className="text-[11px] font-mono text-slate-600">
            ChronoMap · <span className="hidden lg:inline">Drag center divider to resize ({mapWidthPct}%)</span>
          </span>
          <button
            type="button"
            onClick={() => setTimelineCollapsed((v) => !v)}
            aria-pressed={timelineCollapsed}
            className="px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            {timelineCollapsed ? 'Show Map Timeline' : 'Hide Map Timeline'}
          </button>
        </div>

        <div ref={wrapperRef} className="relative flex-1 min-h-0 w-full isolate">
          <div ref={containerRef} className="relative z-0 w-full h-full" />
          {/* Desktop drag-to-resize slider between map and detail pane */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize ChronoMap window"
            aria-valuemin={35}
            aria-valuemax={85}
            aria-valuenow={mapWidthPct}
            tabIndex={0}
            onPointerDown={handleStartDrag}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setMapWidthPct((p) => Math.max(35, p - 5));
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                setMapWidthPct((p) => Math.min(85, p + 5));
              }
            }}
            style={{ left: `${mapWidthPct}%` }}
            title="Drag to resize map window (or use Left/Right arrows)"
            className={`hidden lg:flex items-center justify-center absolute top-0 bottom-0 -translate-x-1/2 w-3 z-30 cursor-col-resize group focus-visible:outline-none ${
              dragging ? 'bg-teal-500/20' : 'hover:bg-teal-500/15'
            }`}
          >
            <div
              className={`w-1 h-12 rounded-full transition-colors ${
                dragging ? 'bg-teal-700' : 'bg-slate-400/80 group-hover:bg-teal-700'
              }`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/chrono-manifest"
      label="ChronoManifest"
      beat={beat}
      viewState={viewState}
    />
  );
}
