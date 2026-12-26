import React, { useEffect, useRef, useState } from 'react';
import { Crop, RotateCcw } from 'lucide-react';

function resolveIiifCanvasImage(manifest, canvasIndex = 0) {
  if (!manifest || typeof manifest !== 'object') return '';
  const canvases = manifest.items || manifest.sequences?.[0]?.canvases || [];
  const canvas = canvases[canvasIndex] || canvases[0];
  if (!canvas) return '';

  // IIIF v3 painting annotation body (object or array)
  const rawBody = canvas.items?.[0]?.items?.[0]?.body;
  const body = Array.isArray(rawBody) ? rawBody[0] : rawBody;
  if (body) {
    const bodyService = Array.isArray(body.service) ? body.service[0] : body.service;
    const serviceId = bodyService?.id || bodyService?.['@id'];
    if (body.id && !String(body.id).endsWith('/info.json')) {
      return body.id;
    }
    if (serviceId) {
      return `${String(serviceId).replace(/\/$/, '')}/full/!1000,1000/0/default.jpg`;
    }
  }

  // IIIF v2 canvas image resource
  const resource = canvas.images?.[0]?.resource;
  if (resource) {
    const resId = resource['@id'] || resource.id;
    if (resId && !String(resId).endsWith('/info.json')) {
      return resId;
    }
    const resService = Array.isArray(resource.service) ? resource.service[0] : resource.service;
    const serviceId = resService?.['@id'] || resService?.id;
    if (serviceId) {
      return `${String(serviceId).replace(/\/$/, '')}/full/!1000,1000/0/default.jpg`;
    }
  }

  // Fallback to canvas thumbnail
  const thumb = Array.isArray(canvas.thumbnail) ? canvas.thumbnail[0] : canvas.thumbnail;
  if (typeof thumb === 'string') return thumb;
  if (thumb?.id) return thumb.id;
  if (thumb?.['@id']) return thumb['@id'];

  return '';
}

async function resolvePreviewImage(beat) {
  if (!beat) return '';

  // For IIIF beats, always resolve the IIIF manifest canvas first so media
  // attachments or cover images don't shadow the actual deep-zoom canvas.
  if (beat.viewer === 'iiif' && beat.src) {
    try {
      const res = await fetch(beat.src);
      if (res.ok) {
        const manifest = await res.json();
        const canvasIndex =
          beat.prompt?.focusViewState?.canvasIndex ?? beat.viewState?.canvasIndex ?? 0;
        const iiifImg = resolveIiifCanvasImage(manifest, canvasIndex);
        if (iiifImg) return iiifImg;
      }
    } catch {
      // Fall through to coverImage / media fallback
    }
  }

  if (beat.viewer === 'image' && beat.src) return beat.src;
  if (beat.coverImage) return beat.coverImage;
  if (beat.media?.[0]?.type === 'image' && beat.media[0].src) return beat.media[0].src;
  return '';
}

export function RegionBoxPicker({ beat, value, onChange, label = 'Draw Region Box on Canvas' }) {
  const boxRef = useRef(null);
  const [imgUrl, setImgUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [draftBox, setDraftBox] = useState(null);

  const targetCanvasIndex =
    beat?.prompt?.focusViewState?.canvasIndex ?? beat?.viewState?.canvasIndex ?? 0;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    resolvePreviewImage(beat).then((url) => {
      if (!cancelled) {
        setImgUrl(url);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [beat?.id, beat?.src, beat?.viewer, beat?.coverImage, targetCanvasIndex]);

  const activeBox = draftBox || (Array.isArray(value) && value.length === 4 ? value : null);

  const getRelPoint = (e) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const pt = getRelPoint(e);
    if (!pt) return;
    setDragStart(pt);
    setDraftBox([
      Number(pt.x.toFixed(3)),
      Number(pt.y.toFixed(3)),
      0.02,
      0.02,
    ]);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStart) return;
    const pt = getRelPoint(e);
    if (!pt) return;
    const x = Math.min(dragStart.x, pt.x);
    const y = Math.min(dragStart.y, pt.y);
    const w = Math.max(0.02, Math.abs(pt.x - dragStart.x));
    const h = Math.max(0.02, Math.abs(pt.y - dragStart.y));
    setDraftBox([
      Number(x.toFixed(3)),
      Number(y.toFixed(3)),
      Number(w.toFixed(3)),
      Number(h.toFixed(3)),
    ]);
  };

  const finishDrag = () => {
    if (dragStart && draftBox) {
      onChange?.(draftBox);
    }
    setDragStart(null);
    setDraftBox(null);
  };

  return (
    <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
          <Crop className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
          <span>{label}</span>
        </span>
        {activeBox && (
          <button
            type="button"
            onClick={() => onChange?.(null)}
            className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-rose-600"
          >
            <RotateCcw className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-40 flex items-center justify-center text-xs font-mono text-slate-500">
          Loading canvas preview…
        </div>
      ) : imgUrl ? (
        <div className="flex items-center justify-center w-full rounded border border-slate-300 bg-slate-900 overflow-hidden">
          <div
            ref={boxRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="relative inline-block max-w-full select-none cursor-crosshair touch-none"
          >
            <img
              src={imgUrl}
              alt="Canvas region picker"
              draggable={false}
              className="block max-h-64 max-w-full w-auto h-auto pointer-events-none"
            />
            {activeBox && (
              <div
                className="absolute border-2 border-teal-400 bg-teal-500/25 pointer-events-none shadow-sm"
                style={{
                  left: `${activeBox[0] * 100}%`,
                  top: `${activeBox[1] * 100}%`,
                  width: `${activeBox[2] * 100}%`,
                  height: `${activeBox[3] * 100}%`,
                }}
              />
            )}
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-slate-500">
          Add an IIIF manifest URL or image to this beat to draw a region box visually.
        </p>
      )}

      {activeBox && (
        <p className="text-[11px] font-mono text-teal-800">
          regionBox: [{activeBox.join(', ')}]
        </p>
      )}
    </div>
  );
}
