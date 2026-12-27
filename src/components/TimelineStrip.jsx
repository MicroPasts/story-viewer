import React, { useState } from 'react';
import { Clock, ChevronUp, ChevronDown } from 'lucide-react';
import { localize } from '../schema/storyManifest';

export function TimelineStrip({ timeline, beats, activeBeat, activeLang = 'en', onSelectBeat }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const events = timeline?.events;
  if (!Array.isArray(events) || events.length === 0) return null;

  const activeEventId = activeBeat?.timelineEventId || activeBeat?.viewState?.selectedEntityId;
  const activeEvent = events.find((e) => e.id === activeEventId) || events[0];

  const handleEventClick = (eventId) => {
    const linkedBeat = beats.find(
      (b) => b.timelineEventId === eventId || b.viewState?.selectedEntityId === eventId
    );
    if (linkedBeat) {
      onSelectBeat?.(linkedBeat.id);
      setMobileOpen(false);
    }
  };

  return (
    <section
      part="timeline"
      aria-label="Provenance timeline synchronization"
      className="border-t border-slate-200 bg-white shrink-0"
    >
      {/* Mobile compact bar */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="w-full px-3 py-2 flex items-center justify-between gap-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700"
        >
          <span className="flex items-center gap-1.5 min-w-0">
            <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold text-teal-800 shrink-0">
              {activeEvent?.date}
            </span>
            <span className="truncate font-medium">{localize(activeEvent?.title, activeLang)}</span>
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono text-slate-600 shrink-0">
            <span>{events.length}</span>
            {mobileOpen ? (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </span>
        </button>

        {mobileOpen && (
          <div className="max-h-48 overflow-y-auto overscroll-contain story-scroll border-t border-slate-200 px-3 py-2 space-y-1.5 bg-slate-50">
            {events.map((evt) => {
              const isActive = evt.id === activeEventId;
              const hasBeat = beats.some(
                (b) => b.timelineEventId === evt.id || b.viewState?.selectedEntityId === evt.id
              );
              return (
                <button
                  key={evt.id}
                  type="button"
                  disabled={!hasBeat}
                  onClick={() => handleEventClick(evt.id)}
                  className={`w-full px-2.5 py-1.5 rounded-md border text-left flex items-center justify-between gap-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isActive
                      ? 'border-teal-700 bg-teal-50 text-teal-950 font-semibold'
                      : hasBeat
                      ? 'border-slate-300 bg-white text-slate-800 hover:border-teal-600'
                      : 'border-transparent text-slate-500 cursor-default'
                  }`}
                >
                  <span className="truncate font-medium">{localize(evt.title, activeLang)}</span>
                  <span className="text-[11px] font-mono font-semibold text-teal-800 shrink-0">
                    {evt.date}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop horizontal spine */}
      <div className="hidden md:flex px-4 py-1.5 items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1 overflow-x-auto story-scroll">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-700 shrink-0">
            <Clock className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>
              {localize(timeline.title, activeLang) || 'Provenance'} ({events.length})
            </span>
          </div>

          {!desktopCollapsed && (
            <div className="flex items-center gap-1.5">
          {events.map((evt) => {
            const isActive = evt.id === activeEventId;
            const hasBeat = beats.some(
              (b) => b.timelineEventId === evt.id || b.viewState?.selectedEntityId === evt.id
            );
            return (
              <button
                key={evt.id}
                type="button"
                disabled={!hasBeat}
                onClick={() => handleEventClick(evt.id)}
                title={
                  hasBeat
                    ? `${evt.date} — ${localize(evt.title, activeLang)} (${evt.place || evt.actor || ''}) — Click to jump`
                    : `${evt.date} — ${localize(evt.title, activeLang)} (${evt.place || evt.actor || ''})`
                }
                className={`shrink-0 px-2.5 py-1 rounded-md border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                  isActive
                    ? 'border-teal-700 bg-teal-50 text-teal-950 font-semibold'
                    : hasBeat
                    ? 'border-slate-300 bg-white text-slate-800 hover:border-teal-600'
                    : 'border-slate-200 bg-slate-50 text-slate-500 cursor-default'
                }`}
              >
                <span className="text-[11px] font-mono font-semibold mr-1.5 text-teal-800">
                  {evt.date}
                </span>
                <span className="text-xs font-medium">{localize(evt.title, activeLang)}</span>
              </button>
            );
          })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDesktopCollapsed((v) => !v)}
          aria-expanded={!desktopCollapsed}
          aria-label={desktopCollapsed ? 'Expand timeline' : 'Collapse timeline'}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
        >
          <span>{desktopCollapsed ? 'Show timeline' : 'Collapse'}</span>
          {desktopCollapsed ? (
            <ChevronUp className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
