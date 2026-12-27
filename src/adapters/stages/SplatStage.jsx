import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';
import { localize } from '../../schema/storyManifest';

/**
 * Mounts @micropasts/splat-viewer inside an isolated nested ShadowRoot so its
 * Tailwind v4 stylesheet never collides with StoryViewer's Tailwind v3 styles
 * (preserving the folio overview scroll pane and toolbar layout).
 */
export function SplatStage({ beat, viewState = {}, theme, activeLang = 'en', onInteraction }) {
  const hostRef = useRef(null);
  const rootRef = useRef(null);
  const [pkgState, setPkgState] = useState({ checked: false, available: false, mod: null });

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/splat-viewer', null)
      .then((res) => {
        if (!cancelled) setPkgState({ checked: true, ...res });
      })
      .catch(() => {
        if (!cancelled) setPkgState({ checked: true, available: false, mod: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const SplatViewerComponent = pkgState.mod?.SplatViewer || pkgState.mod?.default || null;
  const titleText = localize(beat.title, activeLang) || 'Gaussian Splat';
  const subtitleText =
    localize(viewState.subtitle, activeLang) || localize(beat.caption, activeLang) || '';
  const mmPerUnit =
    viewState.mmPerUnit !== undefined && viewState.mmPerUnit !== null && viewState.mmPerUnit !== ''
      ? Number(viewState.mmPerUnit)
      : null;

  useEffect(() => {
    if (!pkgState.available || !SplatViewerComponent || !hostRef.current) return undefined;

    const host = hostRef.current;
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });

    // Inject scoped host sizing + splat-viewer Tailwind v4 CSS only into this nested ShadowRoot
    let styleEl = shadow.querySelector('style[data-splat-styles]');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-splat-styles', 'true');
      shadow.appendChild(styleEl);
    }
    styleEl.textContent = `:host { display: block; width: 100%; height: 100%; }\n${pkgState.mod?.__styles || ''}`;

    let mountEl = shadow.querySelector('div[data-splat-mount]');
    if (!mountEl) {
      mountEl = document.createElement('div');
      mountEl.setAttribute('data-splat-mount', 'true');
      mountEl.style.width = '100%';
      mountEl.style.height = '100%';
      mountEl.style.display = 'block';
      mountEl.style.position = 'relative';
      shadow.appendChild(mountEl);
    }

    if (!rootRef.current) {
      rootRef.current = createRoot(mountEl);
    }

    rootRef.current.render(
      React.createElement(SplatViewerComponent, {
        key: `${beat.id}:${beat.src || ''}`,
        splatUrl: beat.src || undefined,
        title: titleText,
        subtitle: subtitleText,
        badge: viewState.badge || 'SPLAT',
        paged: typeof viewState.paged === 'boolean' ? viewState.paged : undefined,
        mmPerUnit: Number.isFinite(mmPerUnit) ? mmPerUnit : null,
        measureUnit: viewState.measureUnit || 'mm',
        showScaleBar: Boolean(mmPerUnit),
        enableDeepLink: false,
        enableLocalFiles: false,
        showThemeToggle: false,
        enableFullscreen: false,
        initialTheme: theme === 'light' ? 'light' : 'dark',
        onError: (err) => {
          console.warn('[story-viewer] SplatViewer load error:', err);
        },
      })
    );

    const handlePointer = () => {
      onInteraction?.({
        camera: viewState.camera || undefined,
        mmPerUnit: mmPerUnit ?? undefined,
      });
    };
    host.addEventListener('pointerdown', handlePointer);

    return () => {
      host.removeEventListener('pointerdown', handlePointer);
    };
  }, [
    pkgState,
    SplatViewerComponent,
    beat.id,
    beat.src,
    titleText,
    subtitleText,
    viewState.badge,
    viewState.paged,
    mmPerUnit,
    viewState.measureUnit,
    theme,
  ]);

  useEffect(() => {
    return () => {
      const root = rootRef.current;
      rootRef.current = null;
      if (root) {
        queueMicrotask(() => root.unmount());
      }
    };
  }, []);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/splat-viewer…
      </div>
    );
  }

  if (pkgState.available && SplatViewerComponent) {
    return <div ref={hostRef} className="w-full h-full block relative" />;
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/splat-viewer"
      label="Gaussian Splat 3D Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
