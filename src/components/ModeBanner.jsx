import React from 'react';
import { Compass, RotateCcw } from 'lucide-react';

export function ModeBanner({ mode, onReturnToNarrative }) {
  if (mode !== 'freeform') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full px-4 py-1.5 border-b border-teal-200 bg-teal-50/95 text-slate-800 flex items-center justify-between gap-3 shrink-0 z-20"
    >
      <span className="flex items-center gap-1.5 text-xs font-medium text-teal-800">
        <Compass className="w-3.5 h-3.5 text-teal-700 shrink-0" />
        <span>Freeform Explore — stage unlocked from narrative</span>
      </span>
      <button
        type="button"
        onClick={onReturnToNarrative}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-teal-500"
      >
        <RotateCcw className="w-3 h-3" />
        Return to narrative
      </button>
    </div>
  );
}
