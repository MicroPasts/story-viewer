import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

export function RtiStage({ beat, viewState, theme, onInteraction }) {
  const containerRef = useRef(null);
  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null });

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/rti-viewer', 'micropasts-rti-viewer').then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    el.setAttribute('src', beat.src || '');
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (viewState.shaderMode) el.setAttribute('mode', viewState.shaderMode);
    if (viewState.lightAzimuth !== undefined) {
      el.setAttribute('light-azimuth', String(viewState.lightAzimuth));
    }
    if (viewState.lightElevation !== undefined) {
      el.setAttribute('light-elevation', String(viewState.lightElevation));
    }
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.display = 'block';

    const onLight = () => {
      onInteraction?.({
        lightAzimuth: viewState.lightAzimuth ?? 38,
        lightElevation: viewState.lightElevation ?? 24,
        shaderMode: viewState.shaderMode || 'default',
      });
    };
    el.addEventListener('pointerdown', onLight);
    const host = containerRef.current;
    host.appendChild(el);
    return () => {
      el.removeEventListener('pointerdown', onLight);
      queueMicrotask(() => {
        if (el.parentNode === host) host.removeChild(el);
      });
    };
  }, [pkgState, beat.src, theme, viewState.shaderMode, viewState.lightAzimuth, viewState.lightElevation]);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/rti-viewer…
      </div>
    );
  }

  if (pkgState.available && pkgState.tag) {
    return <div ref={containerRef} className="w-full h-full" />;
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/rti-viewer"
      label="RTI Relighting Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
