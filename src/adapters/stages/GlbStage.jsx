import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';
import { localize } from '../../schema/storyManifest';

/**
 * Extract a 32-character Sketchfab model UID from a Sketchfab model or embed URL.
 */
export function extractSketchfabUid(url) {
  if (!url || typeof url !== 'string') return null;
  if (!/sketchfab\.com/i.test(url)) return null;
  const embedMatch = url.match(/sketchfab\.com\/models\/([a-f0-9]{32})/i);
  if (embedMatch) return embedMatch[1];
  const pageMatch = url.match(/sketchfab\.com\/3d-models\/(?:[^/?#]*-)?([a-f0-9]{32})(?:[/?#]|$)/i);
  if (pageMatch) return pageMatch[1];
  return null;
}

export function GlbStage({ beat, viewState, theme, onInteraction }) {
  const containerRef = useRef(null);
  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null });

  const sketchfabUid = extractSketchfabUid(beat.src);
  const titleText = localize(beat.title) || '3D Model';

  useEffect(() => {
    if (sketchfabUid) return undefined;
    let cancelled = false;
    tryLoadPackage('@micropasts/glb-model-viewer/web-component', 'glb-model-viewer').then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, [sketchfabUid]);

  useEffect(() => {
    if (sketchfabUid || !pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    el.setAttribute('model-url', beat.src || '');
    el.setAttribute('initial-theme', theme === 'light' ? 'light' : 'dark');
    if (titleText) el.setAttribute('title', titleText);
    const minimalFalseAttrs = [
      'show-header',
      'show-bottom-toolbar',
      'show-scale-bar',
      'show-reference-objects',
      'show-animation-timeline',
      'show-theme-toggle',
      'show-locale-toggle',
      'show-telemetry',
      'show-paradata',
      'show-controls-toggle',
      'enable-texture-filters',
      'enable-measure',
      'enable-calibrate',
      'enable-export',
      'enable-fullscreen',
      'enable-ar',
      'enable-deep-link',
      'show-annotations',
      'show-filmstrip',
    ];
    minimalFalseAttrs.forEach((attr) => el.setAttribute(attr, 'false'));
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.display = 'block';

    const onPointer = () => {
      onInteraction?.({
        camera: viewState.camera || { position: [2, 1.5, 2.5], target: [0, 0, 0], fov: 38 },
      });
    };
    el.addEventListener('pointerdown', onPointer);
    const host = containerRef.current;
    host.appendChild(el);
    return () => {
      el.removeEventListener('pointerdown', onPointer);
      queueMicrotask(() => {
        if (el.parentNode === host) host.removeChild(el);
      });
    };
  }, [sketchfabUid, pkgState, beat.src, titleText, theme]);

  if (sketchfabUid) {
    const uiTheme = theme === 'dark' ? 'dark' : 'light';
    const embedUrl = `https://sketchfab.com/models/${sketchfabUid}/embed?autostart=1&ui_theme=${uiTheme}&ui_infos=0&ui_watermark_link=0&dnt=1`;
    return (
      <div className="w-full h-full bg-slate-100 relative">
        <iframe
          key={sketchfabUid}
          title={titleText}
          src={embedUrl}
          className="w-full h-full border-0 block"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/glb-model-viewer…
      </div>
    );
  }

  if (pkgState.available && pkgState.tag) {
    return <div ref={containerRef} className="w-full h-full" />;
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/glb-model-viewer"
      label="3D GLB Model Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
