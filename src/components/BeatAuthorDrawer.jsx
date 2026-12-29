import React from 'react';
import { Camera, Copy, Check, Download, X } from 'lucide-react';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { applyViewStateToStory, downloadJsonFile } from '../utils/viewerHelpers';

export function BeatAuthorDrawer({
  isOpen,
  story,
  activeBeat,
  liveViewState,
  onCaptureViewState,
  onClose,
}) {
  const { copied, copy } = useCopyFeedback(1800);

  if (!isOpen || !activeBeat) return null;

  const updatedStory = applyViewStateToStory(story, activeBeat.id, liveViewState);
  const payload = JSON.stringify(liveViewState || {}, null, 2);

  return (
    <aside
      aria-label="Curator view-state authoring drawer"
      className="border-t border-stone-200 dark:border-neutral-800 bg-stone-50 dark:bg-neutral-950 p-4 space-y-3 shrink-0"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Curator View-State Capture
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Beat: <code className="font-mono">{activeBeat.id}</code> ({activeBeat.viewer})
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authoring drawer"
          className="p-1.5 rounded-md text-stone-500 hover:bg-stone-200 dark:hover:bg-neutral-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <pre className="p-3 rounded-lg bg-neutral-900 text-amber-300 text-[11px] font-mono overflow-x-auto max-h-36 story-scroll">
        {payload}
      </pre>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onCaptureViewState?.({ beatId: activeBeat.id, viewState: liveViewState })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <Camera className="w-3.5 h-3.5" />
          Capture Current View
        </button>

        <button
          type="button"
          onClick={() => copy(payload)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy ViewState'}
        </button>

        {updatedStory && (
          <button
            type="button"
            onClick={() => downloadJsonFile(updatedStory, `${updatedStory.id || 'story'}.json`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export story.json
          </button>
        )}
      </div>
    </aside>
  );
}
