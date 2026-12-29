import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

function stripHtml(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTextFromValue(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) {
    for (const item of val) {
      const text = extractTextFromValue(item);
      if (text) return text;
    }
    return '';
  }
  if (typeof val === 'object') {
    if (typeof val.value === 'string') return val.value;
    if (typeof val.chars === 'string') return val.chars;
    const firstLang = val.en || Object.values(val)[0];
    return extractTextFromValue(firstLang);
  }
  return '';
}

function parseXywhFragment(fragment, cw, ch) {
  if (!fragment || !cw || !ch) return null;
  const pctMatch = String(fragment).match(
    /xywh=percent:([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i
  );
  if (pctMatch) {
    const [, x, y, w, h] = pctMatch.map(Number);
    return [
      Math.max(0, Math.min(1, x / 100)),
      Math.max(0, Math.min(1, y / 100)),
      Math.max(0.02, Math.min(1, w / 100)),
      Math.max(0.02, Math.min(1, h / 100)),
    ];
  }
  const pxMatch = String(fragment).match(/xywh=([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i);
  if (pxMatch) {
    const [, x, y, w, h] = pxMatch.map(Number);
    return [
      Math.max(0, Math.min(1, x / cw)),
      Math.max(0, Math.min(1, y / ch)),
      Math.max(0.02, Math.min(1, w / cw)),
      Math.max(0.02, Math.min(1, h / ch)),
    ];
  }
  return null;
}

function extractRegionBoxFromTarget(target, cw, ch) {
  if (!target) return null;
  if (typeof target === 'string') {
    return parseXywhFragment(target, cw, ch);
  }
  if (Array.isArray(target)) {
    for (const t of target) {
      const box = extractRegionBoxFromTarget(t, cw, ch);
      if (box) return box;
    }
    return null;
  }
  if (typeof target === 'object') {
    if (typeof target.id === 'string') {
      const fromId = parseXywhFragment(target.id, cw, ch);
      if (fromId) return fromId;
    }
    if (typeof target.source === 'string') {
      const fromSource = parseXywhFragment(target.source, cw, ch);
      if (fromSource) return fromSource;
    }
    const selectors = Array.isArray(target.selector)
      ? target.selector
      : target.selector
      ? [target.selector]
      : [];
    for (const sel of selectors) {
      if (typeof sel === 'string') {
        const box = parseXywhFragment(sel, cw, ch);
        if (box) return box;
      } else if (sel && typeof sel === 'object') {
        const val = sel.value || sel.default?.value || '';
        const box = parseXywhFragment(val, cw, ch);
        if (box) return box;
      }
    }
  }
  return null;
}

function normalizePixelBox(xywh, cw, ch) {
  if (!Array.isArray(xywh) || xywh.length !== 4 || !cw || !ch) return null;
  const [x, y, w, h] = xywh.map(Number);
  if (![x, y, w, h].every(Number.isFinite)) return null;
  return [
    Math.max(0, Math.min(1, x / cw)),
    Math.max(0, Math.min(1, y / ch)),
    Math.max(0.02, Math.min(1, w / cw)),
    Math.max(0.02, Math.min(1, h / ch)),
  ];
}

function normalizePolygonBox(polygon, cw, ch) {
  if (!Array.isArray(polygon) || polygon.length < 2 || !cw || !ch) return null;
  const xs = polygon.map((p) => Number(Array.isArray(p) ? p[0] : p?.x)).filter(Number.isFinite);
  const ys = polygon.map((p) => Number(Array.isArray(p) ? p[1] : p?.y)).filter(Number.isFinite);
  if (!xs.length || !ys.length) return null;
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  return normalizePixelBox([minX, minY, Math.max(1, maxX - minX), Math.max(1, maxY - minY)], cw, ch);
}

/**
 * Extract clickable region hotspots from a ParsedManifest (from @micropasts/iiif-viewer)
 * or raw IIIF Presentation v2/v3 manifest JSON.
 */
export function extractIiifHotspots(manifest) {
  if (!manifest || typeof manifest !== 'object') return [];
  const hotspots = [];
  const seen = new Set();

  const pushHotspot = (id, rawLabel, canvasIndex, regionBox) => {
    if (!regionBox) return;
    const key = id || `${canvasIndex}:${regionBox.map((n) => n.toFixed(4)).join(',')}`;
    if (seen.has(key)) return;
    seen.add(key);
    const cleaned = stripHtml(rawLabel) || `Annotation ${hotspots.length + 1}`;
    hotspots.push({
      id: id || `iiif-hs-${canvasIndex}-${hotspots.length}`,
      label: cleaned.length > 60 ? `${cleaned.slice(0, 59)}…` : cleaned,
      fullText: cleaned,
      viewState: {
        canvasIndex,
        regionBox,
      },
    });
  };

  // 1. ParsedManifest format from @micropasts/iiif-viewer
  if (Array.isArray(manifest.canvases)) {
    manifest.canvases.forEach((canvas, canvasIndex) => {
      const cw = Number(canvas.canvasWidth) || Number(canvas.image?.width) || 0;
      const ch = Number(canvas.canvasHeight) || Number(canvas.image?.height) || 0;
      if (!cw || !ch) return;

      const annos = Array.isArray(canvas.annotations) ? canvas.annotations : [];
      annos.forEach((anno, idx) => {
        const regionBox =
          normalizePixelBox(anno.xywh, cw, ch) ||
          normalizePolygonBox(anno.polygon, cw, ch) ||
          extractRegionBoxFromTarget(anno.target, cw, ch);
        if (!regionBox) return;
        const text = anno.text || extractTextFromValue(anno.rawText) || `Annotation ${idx + 1}`;
        pushHotspot(anno.id || `iiif-hs-${canvasIndex}-${idx}`, text, canvasIndex, regionBox);
      });
    });

    if (hotspots.length > 0) {
      return hotspots.slice(0, 24);
    }
  }

  // 2. Raw IIIF Presentation v2/v3 manifest JSON
  const raw = manifest.raw || manifest;
  const canvases = raw.items || raw.sequences?.[0]?.canvases || [];

  canvases.forEach((canvas, canvasIndex) => {
    const firstBody = canvas.items?.[0]?.items?.[0]?.body;
    const firstResource = canvas.images?.[0]?.resource;
    const cw = Number(canvas.width) || Number(firstBody?.width) || Number(firstResource?.width) || 0;
    const ch =
      Number(canvas.height) || Number(firstBody?.height) || Number(firstResource?.height) || 0;
    if (!cw || !ch) return;

    const annoPages = [
      ...(Array.isArray(canvas.annotations) ? canvas.annotations : []),
      ...(Array.isArray(canvas.otherContent) ? canvas.otherContent : []),
    ];

    annoPages.forEach((page) => {
      const items = page?.items || page?.resources || [];
      items.forEach((anno, idx) => {
        const target = anno.target ?? anno.on;
        const regionBox = extractRegionBoxFromTarget(target, cw, ch);
        if (!regionBox) return;
        const label =
          extractTextFromValue(anno.body) ||
          extractTextFromValue(anno.resource) ||
          extractTextFromValue(anno.label) ||
          `Annotation ${hotspots.length + 1}`;
        pushHotspot(anno.id || anno['@id'] || `iiif-hs-${canvasIndex}-${idx}`, label, canvasIndex, regionBox);
      });
    });
  });

  return hotspots.slice(0, 24);
}

export function getCanvasMeta(parsedManifest, rawManifest) {
  if (Array.isArray(parsedManifest?.canvases) && parsedManifest.canvases.length > 0) {
    return parsedManifest.canvases.map((c, idx) => ({
      id: c.id || `canvas-${idx}`,
      width: Number(c.canvasWidth) || Number(c.image?.width) || 2000,
      height: Number(c.canvasHeight) || Number(c.image?.height) || 2000,
    }));
  }
  const raw = rawManifest || parsedManifest?.raw || parsedManifest;
  if (!raw || typeof raw !== 'object') return [];
  const canvases = raw.items || raw.sequences?.[0]?.canvases || [];
  return canvases.map((c, idx) => {
    const firstBody = c.items?.[0]?.items?.[0]?.body;
    const firstResource = c.images?.[0]?.resource;
    return {
      id: c.id || c['@id'] || `canvas-${idx}`,
      width: Number(c.width) || Number(firstBody?.width) || Number(firstResource?.width) || 2000,
      height: Number(c.height) || Number(firstBody?.height) || Number(firstResource?.height) || 2000,
    };
  });
}

export function toPixelFocusRegion(regionBox, canvasSize) {
  if (!Array.isArray(regionBox) || regionBox.length !== 4) return undefined;
  const [rx, ry, rw, rh] = regionBox.map(Number);
  if (![rx, ry, rw, rh].every(Number.isFinite)) return undefined;
  const cw = canvasSize?.width || 2000;
  const ch = canvasSize?.height || 2000;
  return [
    Math.round(Math.max(0, Math.min(1, rx)) * cw),
    Math.round(Math.max(0, Math.min(1, ry)) * ch),
    Math.round(Math.max(0.02, Math.min(1, rw)) * cw),
    Math.round(Math.max(0.02, Math.min(1, rh)) * ch),
  ];
}

function applyRegionFocus(viewer, viewState, canvasSizes) {
  if (!viewer || !viewState) return;
  const idx = typeof viewState.canvasIndex === 'number' ? viewState.canvasIndex : 0;
  const canvasSize = canvasSizes[idx];
  const focusRegion = toPixelFocusRegion(viewState.regionBox, canvasSize);
  const highlight = Boolean(viewState._highlightRegion);

  if (focusRegion) {
    const sameCanvas = viewer.state?.canvasIndex === idx;
    const osdCtrl = viewer.osdController;
    const hasLoadedImage = Boolean(osdCtrl?.osd?.world?.getItemAt?.(0));
    if (sameCanvas && hasLoadedImage && typeof osdCtrl.focusAnnotation === 'function') {
      osdCtrl.setStructureRegion?.(highlight ? focusRegion : null, highlight ? canvasSize || null : null);
      osdCtrl.focusAnnotation({
        xywh: focusRegion,
        canvasSize: canvasSize || null,
      });
      return;
    }
    viewer.goToCanvas?.(
      idx,
      highlight ? { focusRegion, exactRegion: focusRegion } : { focusRegion }
    );
  } else {
    viewer.osdController?.setStructureRegion?.(null);
    if (typeof viewState.canvasIndex === 'number' && viewer.state?.canvasIndex !== idx) {
      viewer.goToCanvas?.(idx);
    }
  }
}

export function IIIFStage({ beat, viewState, theme, onInteraction, onManifestHotspots }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);
  const canvasSizesRef = useRef([]);
  const parsedManifestRef = useRef(null);
  const manifestLoadedRef = useRef(false);
  const latestViewStateRef = useRef(viewState);
  latestViewStateRef.current = viewState;
  const latestCallbacksRef = useRef({ onInteraction, onManifestHotspots });
  latestCallbacksRef.current = { onInteraction, onManifestHotspots };

  const regionBoxKey =
    Array.isArray(viewState?.regionBox) && viewState.regionBox.length === 4
      ? viewState.regionBox.join(',')
      : '';

  const [pkgState, setPkgState] = useState({ checked: false, available: false, mod: null });

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/iiif-viewer', null).then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!pkgState.available || !pkgState.mod?.IIIFViewer || !containerRef.current) return undefined;
    const host = containerRef.current;
    host.innerHTML = '';
    let cancelled = false;
    let initFocusTimer = null;
    let extAnnoTimer = null;
    const fetchController = typeof AbortController !== 'undefined' ? new AbortController() : null;
    manifestLoadedRef.current = false;
    parsedManifestRef.current = null;
    canvasSizesRef.current = [];

    const emitHotspots = (parsed, raw) => {
      if (cancelled) return;
      const fromParsed = parsed ? extractIiifHotspots(parsed) : [];
      const fromRaw = raw ? extractIiifHotspots(raw) : [];
      const extracted = fromParsed.length >= fromRaw.length ? fromParsed : fromRaw;
      if (extracted.length > 0) {
        latestCallbacksRef.current.onManifestHotspots?.(beat.id, extracted);
      }
    };

    const viewer = new pkgState.mod.IIIFViewer(host, {
      manifestUrl: beat.src || '',
      theme: 'light',
      height: '100%',
      showUrlInput: false,
      showSidebar: false,
      allowManifestDrop: false,
      externalViewers: false,
      onManifestLoad: (parsedManifest, rawManifest) => {
        if (cancelled) return;
        fetchController?.abort();
        viewerRef.current?.osdController?.setAnnotationsVisible?.(false);
        parsedManifestRef.current = parsedManifest || null;
        canvasSizesRef.current = getCanvasMeta(parsedManifest, rawManifest);
        manifestLoadedRef.current = true;
        emitHotspots(parsedManifest, rawManifest);

        // IIIFViewer invokes onManifestLoad before assigning this.state.manifest
        // and calling its own initial goToCanvas(0), so defer our region focus.
        initFocusTimer = setTimeout(() => {
          if (cancelled || !viewerRef.current) return;
          viewerRef.current.osdController?.setAnnotationsVisible?.(false);
          applyRegionFocus(viewerRef.current, latestViewStateRef.current, canvasSizesRef.current);
        }, 0);
      },
      onCanvasChange: () => {
        if (cancelled || !parsedManifestRef.current) return;
        viewerRef.current?.osdController?.setAnnotationsVisible?.(false);
        // External annotation pages are fetched asynchronously right after onCanvasChange.
        clearTimeout(extAnnoTimer);
        extAnnoTimer = setTimeout(() => {
          if (!cancelled && parsedManifestRef.current) {
            viewerRef.current?.osdController?.setAnnotationsVisible?.(false);
            emitHotspots(parsedManifestRef.current, null);
          }
        }, 400);
      },
    });
    if (viewer.wrapper) {
      viewer.wrapper.style.height = '100%';
      viewer.wrapper.style.width = '100%';
      const rootEl = viewer.wrapper.querySelector?.('[data-el="viewer-root"]');
      if (rootEl) {
        rootEl.style.height = '100%';
        rootEl.style.minHeight = '0';
        rootEl.classList.remove('rounded-xl', 'border', 'shadow-lg');
      }
      requestAnimationFrame(() => {
        if (!cancelled) viewer.handleViewportResize?.();
      });
    }
    viewer.osdController?.setAnnotationsVisible?.(false);
    viewerRef.current = viewer;

    // Fallback fetch in case manifest has inline annotations not yet surfaced;
    // aborted automatically once onManifestLoad fires or on unmount.
    if (beat.src) {
      fetch(beat.src, fetchController ? { signal: fetchController.signal } : undefined)
        .then((r) => (r.ok ? r.json() : null))
        .then((rawManifest) => {
          if (cancelled || !rawManifest) return;
          if (canvasSizesRef.current.length === 0) {
            canvasSizesRef.current = getCanvasMeta(null, rawManifest);
          }
          if (!parsedManifestRef.current) {
            emitHotspots(null, rawManifest);
          }
        })
        .catch(() => {});
    }

    const handlePointer = () => {
      latestCallbacksRef.current.onInteraction?.({
        canvasIndex: latestViewStateRef.current?.canvasIndex ?? 0,
        regionBox: latestViewStateRef.current?.regionBox,
      });
    };
    host.addEventListener('pointerdown', handlePointer);

    return () => {
      cancelled = true;
      fetchController?.abort();
      clearTimeout(initFocusTimer);
      clearTimeout(extAnnoTimer);
      host.removeEventListener('pointerdown', handlePointer);
      manifestLoadedRef.current = false;
      parsedManifestRef.current = null;
      viewerRef.current = null;
      viewer?.destroy?.();
    };
  }, [pkgState, beat.id, beat.src, theme]);

  // React to hotspot / Look Closer regionBox, canvasIndex, highlight toggle, or explicit refocus clicks
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !manifestLoadedRef.current) return;
    viewer.osdController?.setAnnotationsVisible?.(false);
    if (!viewState?._highlightRegion && !viewState?._focusNonce) {
      viewer.osdController?.setStructureRegion?.(null);
      return;
    }
    applyRegionFocus(viewer, viewState, canvasSizesRef.current);
  }, [
    viewState?.canvasIndex,
    regionBoxKey,
    viewState?._highlightRegion,
    viewState?._focusNonce,
  ]);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/iiif-viewer…
      </div>
    );
  }

  if (pkgState.available && pkgState.mod?.IIIFViewer) {
    const activeAnnoText =
      viewState?._highlightRegion && viewState?._activeAnnotationText
        ? viewState._activeAnnotationText
        : '';

    return (
      <div className="relative w-full h-full">
        <div ref={containerRef} className="w-full h-full" />
        {activeAnnoText && (
          <div
            role="status"
            aria-live="polite"
            className="absolute bottom-3 right-3 z-20 max-w-xs sm:max-w-sm rounded-lg border-2 border-teal-700 bg-white shadow-2xl px-3.5 py-2.5 text-xs text-slate-900 pointer-events-auto"
          >
            <span className="block font-mono uppercase tracking-wider text-[10px] font-bold text-teal-800 mb-0.5">
              Annotation
            </span>
            <p className="leading-relaxed">{activeAnnoText}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/iiif-viewer"
      label="IIIF Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
