import React from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { getAdapter } from '../adapters/adapterRegistry';

const FULL_BLEED_VIEWERS = new Set(['iiif', 'glb', 'chrono', 'image', 'splat']);

function UnknownViewerFallback({ beat }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-900">
      <div className="max-w-md rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 space-y-3 shadow-sm">
        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
          <AlertCircle className="w-5 h-5" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Viewer adapter &ldquo;{beat.viewer}&rdquo; not registered
        </h3>
        {beat.caption && (
          <p className="text-xs text-slate-600 dark:text-slate-400">{beat.caption}</p>
        )}
        {beat.sourceUrl && (
          <a
            href={beat.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
          >
            Open source resource <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function StageHost({
  story,
  beat,
  viewState,
  theme,
  mode,
  layout,
  activeLang = 'en',
  onInteraction,
  onManifestHotspots,
}) {
  if (!beat) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 text-sm">
        No story beat selected.
      </div>
    );
  }

  const adapter = getAdapter(beat.viewer);
  const needsFolioOffset =
    layout === 'folio' && !FULL_BLEED_VIEWERS.has(beat.viewer);

  return (
    <div
      key={beat.viewer}
      part="stage"
      className={`w-full h-full transition-opacity duration-300 bg-slate-100 dark:bg-slate-900 ${
        needsFolioOffset ? 'lg:pl-[440px] xl:pl-[480px]' : ''
      }`}
      aria-label={`Stage viewer: ${adapter?.label || beat.viewer}`}
    >
      {adapter ? (
        adapter.render({
          story,
          beat,
          viewState,
          theme,
          mode,
          activeLang,
          onInteraction,
          onManifestHotspots,
        })
      ) : (
        <UnknownViewerFallback beat={beat} />
      )}
    </div>
  );
}
