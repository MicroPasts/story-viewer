import React, { useEffect, useMemo, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { buildChronoDatasetFromStory, yearToTimestamp } from '../../utils/chronoDataset';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

export { buildChronoDatasetFromStory, yearToTimestamp };

const CHRONO_STYLE_ID = 'story-viewer-chrono-layout';

function applyMapWidthStyle(el, pct, hideTimeline) {
  if (!el) return;
  el.style.setProperty('--chrono-map-width', `${pct}%`);
  el.style.setProperty('--chrono-detail-width', `${100 - pct}%`);
  el.dataset.timelineCollapsed = hideTimeline ? 'true' : 'false';

  const root = el.shadowRoot || el;
  if (!root || typeof root.querySelector !== 'function') return;

  let style = root.querySelector(`#${CHRONO_STYLE_ID}`);
  if (!style) {
    style = document.createElement('style');
    style.id = CHRONO_STYLE_ID;
    root.appendChild(style);
  }
  style.textContent = `
    @media (min-width: 1024px) {
      .lg\\:grid-cols-12 { grid-template-columns: ${pct}% ${100 - pct}%; }
      .lg\\:grid-cols-12 > .lg\\:col-span-5,
      .lg\\:grid-cols-12 > .lg\\:col-span-6,
      .lg\\:grid-cols-12 > .lg\\:col-span-7 { grid-column: auto; }
    }
    @media (max-width: 767px) {
      .maplibregl-map { min-height: 260px; }
    }
    ${
      hideTimeline
        ? `[data-chrono-timeline], .chrono-timeline, [data-el="timeline"] { display: none; }`
        : ''
    }
  `;
  window.dispatchEvent(new Event('resize'));
}

function removeMapWidthStyle(el) {
  const root = el?.shadowRoot || el;
  const style = root?.querySelector?.(`#${CHRONO_STYLE_ID}`);
  if (style?.parentNode) {
    style.parentNode.removeChild(style);
  }
}

export function ChronoStage({ story, beat, viewState, theme, onInteraction }) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);
  const elRef = useRef(null);
  const dragCleanupRef = useRef(null);
  const latestRef = useRef({ viewState, beatId: beat.id, onInteraction });
  latestRef.current = { viewState, beatId: beat.id, onInteraction };

  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null });
  const [mapWidthPct, setMapWidthPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [timelineCollapsed, setTimelineCollapsed] = useState(false);
  const layoutRef = useRef({ mapWidthPct, timelineCollapsed });
  layoutRef.current = { mapWidthPct, timelineCollapsed };

  const synthesizedDataset = useMemo(() => buildChronoDatasetFromStory(story), [story]);

  useEffect(() => {
    if (elRef.current) {
      applyMapWidthStyle(elRef.current, mapWidthPct, timelineCollapsed);
    }
  }, [mapWidthPct, timelineCollapsed]);

  // Ensure any active drag window listeners are always removed on unmount
  useEffect(() => {
    return () => {
      dragCleanupRef.current?.();
      dragCleanupRef.current = null;
    };
  }, []);

  const handleStartDrag = (e) => {
    e.preventDefault();
    dragCleanupRef.current?.();
    setDragging(true);

    const onMove = (ev) => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const rawPct = ((clientX - rect.left) / rect.width) * 100;
      setMapWidthPct(Math.round(Math.max(35, Math.min(85, rawPct))));
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      dragCleanupRef.current = null;
    };

    const onUp = () => {
      cleanup();
      setDragging(false);
      window.dispatchEvent(new Event('resize'));
    };

    dragCleanupRef.current = cleanup;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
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

  // Mount effect: recreate the custom element only when package or data source changes
  useEffect(() => {
    if (!pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    if (beat.src) {
      el.setAttribute('initial-url', beat.src);
    } else if (beat.data || synthesizedDataset) {
      el.initialData = beat.data || synthesizedDataset;
    }
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (latestRef.current.viewState?.selectedEntityId) {
      el.setAttribute('initial-item-id', latestRef.current.viewState.selectedEntityId);
    }
    el.setAttribute('show-ingest', 'false');
    el.setAttribute('show-theme-toggle', 'false');
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.minHeight = '360px';
    el.style.display = 'block';

    const onPointer = () => {
      const { viewState: vs, beatId, onInteraction: cb } = latestRef.current;
      cb?.({ selectedEntityId: vs?.selectedEntityId || beatId });
    };
    el.addEventListener('pointerdown', onPointer);
    const host = containerRef.current;
    elRef.current = el;
    host.appendChild(el);

    const rafId = requestAnimationFrame(() => {
      if (elRef.current === el) {
        applyMapWidthStyle(el, layoutRef.current.mapWidthPct, layoutRef.current.timelineCollapsed);
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      removeMapWidthStyle(el);
      if (elRef.current === el) elRef.current = null;
      el.removeEventListener('pointerdown', onPointer);
      if (el.parentNode === host) {
        host.removeChild(el);
      }
    };
  }, [pkgState, beat.src, beat.data, synthesizedDataset]);

  // Prop-sync effect: update theme and selected entity without remounting
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (viewState?.selectedEntityId) {
      el.setAttribute('initial-item-id', viewState.selectedEntityId);
    } else {
      el.removeAttribute('initial-item-id');
    }
  }, [theme, viewState?.selectedEntityId]);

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
