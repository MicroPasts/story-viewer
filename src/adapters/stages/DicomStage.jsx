import React, { useEffect, useRef, useState } from 'react';
import { tryLoadPackage } from '../adapterRegistry';
import { MissingPeerPlaceholder } from './MissingPeerPlaceholder';

export function DicomStage({ beat, viewState, theme, onInteraction }) {
  const containerRef = useRef(null);
  const elRef = useRef(null);
  const latestRef = useRef({ viewState, onInteraction });
  latestRef.current = { viewState, onInteraction };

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

  // Mount effect: recreate the custom element only when package or source changes
  useEffect(() => {
    if (!pkgState.available || !pkgState.tag || !containerRef.current) return undefined;
    const el = document.createElement(pkgState.tag);
    el.setAttribute('src', beat.src || 'synthetic://amphora');
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (latestRef.current.viewState?.preset) {
      el.setAttribute('preset', latestRef.current.viewState.preset);
    }
    if (latestRef.current.viewState?.mprLayout) {
      el.setAttribute('layout', latestRef.current.viewState.mprLayout);
    }
    el.style.width = '100%';
    el.style.height = '100%';
    el.style.display = 'block';

    const onSlice = (e) => {
      const { viewState: vs, onInteraction: cb } = latestRef.current;
      cb?.({ sliceIndex: e.detail?.axial ?? vs?.sliceIndex });
    };
    el.addEventListener('slice-change', onSlice);
    const host = containerRef.current;
    elRef.current = el;
    host.appendChild(el);

    return () => {
      el.removeEventListener('slice-change', onSlice);
      if (elRef.current === el) elRef.current = null;
      if (el.parentNode === host) {
        host.removeChild(el);
      }
    };
  }, [pkgState, beat.src]);

  // Prop-sync effect: update theme, preset, and layout without remounting
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    el.setAttribute('theme', theme === 'light' ? 'light' : 'dark');
    if (viewState?.preset) {
      el.setAttribute('preset', viewState.preset);
    } else {
      el.removeAttribute('preset');
    }
    if (viewState?.mprLayout) {
      el.setAttribute('layout', viewState.mprLayout);
    } else {
      el.removeAttribute('layout');
    }
  }, [theme, viewState?.preset, viewState?.mprLayout]);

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
