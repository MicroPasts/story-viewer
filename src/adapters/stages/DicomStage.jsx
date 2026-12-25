import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

export function DicomStage({ beat, viewState, theme, onInteraction }) {
  const containerRef = useRef(null);
  const [pkgState, setPkgState] = useState({ checked: false, available: false, tag: null });

  useEffect(() => {
    let cancelled = false;
    tryLoadPackage('@micropasts/dicom-viewer', 'micropasts-dicom-viewer').then((res) => {
      if (!cancelled) setPkgState({ checked: true, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    el.setAttribute('src', beat.src || 'synthetic://amphora');
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (viewState.preset) el.setAttribute('preset', viewState.preset);
    if (viewState.mprLayout) el.setAttribute('layout', viewState.mprLayout);
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.display = 'block';

    const onSlice = (e) => onInteraction?.({ sliceIndex: e.detail?.axial ?? viewState.sliceIndex });
    el.addEventListener('slice-change', onSlice);
    const host = containerRef.current;
    host.appendChild(el);
    return () => {
      el.removeEventListener('slice-change', onSlice);
      queueMicrotask(() => {
        if (el.parentNode === host) host.removeChild(el);
      });
    };
  }, [pkgState, beat.src, theme, viewState.preset, viewState.mprLayout]);

  if (!pkgState.checked) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500">
        Loading @micropasts/dicom-viewer…
      </div>
    );
  }

  if (pkgState.available && pkgState.tag) {
    return <div ref={containerRef} className="w-full h-full" />;
  }

  return (
    <MissingPeerPlaceholder
      packageName="@micropasts/dicom-viewer"
      label="DICOM CT Viewer"
      beat={beat}
      viewState={viewState}
    />
  );
}
