import React, { useState } from 'react';

export function CompareStage({ beat, onInteraction }) {
  const [splitPct, setSplitPct] = useState(50);
  const leftSrc = beat.compare?.leftSrc || beat.src || '';
  const rightSrc = beat.compare?.rightSrc || '';
  const leftLabel = beat.compare?.leftLabel || 'Before';
  const rightLabel = beat.compare?.rightLabel || 'After';

  const handleChange = (val) => {
    const next = Math.max(0, Math.min(100, Number(val)));
    setSplitPct(next);
    onInteraction?.({ compareSplit: next });
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-slate-100 select-none overflow-hidden">
      <div className="flex-1 min-h-0 rounded-lg border border-slate-300 bg-slate-900 relative overflow-hidden flex items-center justify-center">
        {/* Right (underlay) image */}
        {rightSrc ? (
          <img
            src={rightSrc}
            alt={rightLabel}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        ) : (
          <div className="text-xs font-mono text-slate-400">No right comparison image set</div>
        )}

        {/* Left (clipped overlay) image */}
        {leftSrc && (
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={leftSrc}
              alt={leftLabel}
              className="w-full h-full object-contain"
            />
          </div>
        )}

        {/* Divider line */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)] pointer-events-none"
          style={{ left: `${splitPct}%` }}
        />

        {/* Labels */}
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono">
          {leftLabel}
        </span>
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono">
          {rightLabel}
        </span>

        {/* Accessible range slider overlay */}
        <input
          type="range"
          min={0}
          max={100}
          value={splitPct}
          aria-label={`Compare ${leftLabel} and ${rightLabel}`}
          onChange={(e) => handleChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-700">
        <span className="font-medium">
          {leftLabel} vs. {rightLabel}
        </span>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={100}
            value={splitPct}
            aria-label="Comparison curtain position"
            onChange={(e) => handleChange(e.target.value)}
            className="w-32 accent-teal-700"
          />
          <span className="font-mono text-[11px] w-9 text-right">{splitPct}%</span>
        </div>
      </div>
    </div>
  );
}
