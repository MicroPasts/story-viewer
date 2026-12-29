import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

export function LinkedArtStage({ beat, viewState, theme, onInteraction }) {
  const containerRef = useRef(null);
  const elRef = useRef(null);
  const latestRef = useRef({ viewState, beatId: beat.id, onInteraction, theme });
  latestRef.current = { viewState, beatId: beat.id, onInteraction, theme };

  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null, mod: null });

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/linked-art-viewer', 'linked-art-viewer').then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Mount effect: mount custom element or JS viewer when package or data source changes
  useEffect(() => {
    if (!pkgState.available || !containerRef.current) return undefined;
    const host = containerRef.current;
    host.innerHTML = '';

    const onPointer = () => {
      const { viewState: vs, beatId, onInteraction: cb } = latestRef.current;
      cb?.({ selectedEntityId: vs?.selectedEntityId || beatId });
    };

    const currentTheme = latestRef.current.theme === 'light' ? 'light' : 'dark';

    if (pkgState.tag && typeof customElements !== 'undefined' && customElements.get(pkgState.tag)) {
      const el = document.createElement(pkgState.tag);
      if (beat.src) el.setAttribute('url', beat.src);
      if (beat.data) el.setAttribute('data', JSON.stringify(beat.data));
      el.setAttribute('theme', currentTheme);
      el.setAttribute('layout', 'inline');
      el.setAttribute('height', '100%');
      el.setAttribute('show-url-input', 'false');
      el.style.width = '100%';
      el.style.height = '100%';
      el.style.display = 'block';
      el.addEventListener('pointerdown', onPointer);
      elRef.current = el;
      host.appendChild(el);
      return () => {
        el.removeEventListener('pointerdown', onPointer);
        if (elRef.current === el) elRef.current = null;
        if (el.parentNode === host) {
          host.removeChild(el);
        }
      };
    }

    if (pkgState.mod?.LinkedArtViewer) {
      const viewer = new pkgState.mod.LinkedArtViewer(host, {
        url: beat.src || undefined,
        data: beat.data || undefined,
        theme: currentTheme,
        layout: 'inline',
        height: '100%',
        showUrlInput: false,
      });
      host.addEventListener('pointerdown', onPointer);
      return () => {
        host.removeEventListener('pointerdown', onPointer);
        viewer?.destroy?.();
        host.innerHTML = '';
      };
    }

    return undefined;
  }, [pkgState, beat.src, beat.data]);

  // Prop-sync effect: update theme on custom element without remounting
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
  }, [theme]);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/linked-art-viewer…
      </div>
    );
  }

  if (pkgState.available) {
    return <div ref={containerRef} className="w-full h-full" />;
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/linked-art-viewer"
      label="Linked Art Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
