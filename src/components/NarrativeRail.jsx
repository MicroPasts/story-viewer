import React, { useState } from 'react';
import { Volume2, VolumeX, ExternalLink, ChevronDown, ChevronUp, Crosshair, HelpCircle, X } from 'lucide-react';
import { getAdapter } from '../adapters/adapterRegistry';
import { useAudioCue } from '../hooks/useAudioCue';
import { renderMarkdown } from '../utils/markdownRenderer';
import { MediaPlayer } from '../utils/mediaEmbed';
import { localize } from '../schema/storyManifest';

const BADGE_STYLES = {
  iiif: 'text-teal-900 bg-teal-50 border border-teal-300',
  glb: 'text-emerald-900 bg-emerald-50 border border-emerald-300',
  'linked-art': 'text-violet-900 bg-violet-50 border border-violet-300',
  provenance: 'text-sky-900 bg-sky-50 border border-sky-300',
  chrono: 'text-cyan-900 bg-cyan-50 border border-cyan-300',
  dicom: 'text-indigo-900 bg-indigo-50 border border-indigo-300',
  rti: 'text-amber-900 bg-amber-50 border border-amber-300',
  narrative: 'text-rose-900 bg-rose-50 border border-rose-300',
  image: 'text-sky-900 bg-sky-50 border border-sky-300',
  splat: 'text-fuchsia-900 bg-fuchsia-50 border border-fuchsia-300',
};

function toPlainSnippet(markdown, maxLen = 145) {
  const plain = String(markdown || '')
    .replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s*/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}…`;
}

function BeatCard({
  beat,
  isActive,
  registerRef,
  onSelect,
  isFolio,
  activeLang = 'en',
  onFocusHotspot,
  activeHotspotId = null,
  onClearHotspot,
  manifestHotspots = [],
}) {
  const [expanded, setExpanded] = useState(false);
  const [showPromptAnswer, setShowPromptAnswer] = useState(false);
  const { isPlayingAudio, toggleAudio } = useAudioCue(beat.audioCue);
  const adapter = getAdapter(beat.viewer);
  const badgeClass =
    BADGE_STYLES[beat.viewer] || 'text-slate-900 bg-slate-100 border border-slate-300';

  const titleText = localize(beat.title, activeLang);
  const narrativeText = localize(beat.narrative, activeLang);
  const isNarrativeStage = beat.viewer === 'narrative';
  const snippetText = isNarrativeStage ? toPlainSnippet(narrativeText, 145) : '';
  const isLong = !isNarrativeStage && narrativeText.length > 300;
  const displayedText =
    isLong && !expanded ? `${narrativeText.slice(0, 300).trim()}…` : narrativeText;

  return (
    <article
      ref={registerRef}
      part={isActive ? 'card active' : 'card'}
      data-beat-id={beat.id}
      onClick={onSelect}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-current={isActive ? 'step' : undefined}
      className={
        isFolio
          ? `pointer-events-auto max-w-lg rounded-lg border p-4 sm:p-5 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              isActive
                ? 'border-teal-700 bg-white ring-2 ring-teal-700/25 shadow-xl'
                : 'border-slate-300 bg-white/95 hover:bg-white hover:border-slate-400'
            }`
          : `pl-4 pr-3 py-3.5 border-l-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              isActive
                ? 'border-l-teal-700 bg-white shadow-sm rounded-r-md'
                : 'border-l-slate-300 hover:border-l-slate-500 bg-white/95 hover:bg-white'
            }`
      }
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider ${badgeClass}`}
        >
          {adapter?.label || beat.viewer}
        </span>
        <span className="text-[11px] font-mono text-slate-700 font-medium">
          {String(beat.globalIndex + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-semibold text-slate-950 leading-snug">
        {titleText}
      </h3>

      {narrativeText && (
        <div className="mt-2 text-sm leading-relaxed text-slate-800">
          {isNarrativeStage ? (
            <p className="text-slate-700">{snippetText}</p>
          ) : (
            <>
              <div>{renderMarkdown(displayedText)}</div>
              {isLong && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpanded((prev) => !prev);
                  }}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-950 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
                >
                  {expanded ? (
                    <>
                      Show less <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Read full note <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
            </>
          )}
        </div>
      )}

      {!isNarrativeStage && beat.media?.length > 0 && (
        <div className="mt-3 space-y-2.5" onClick={(e) => e.stopPropagation()}>
          {beat.media.map((m, i) => (
            <figure
              key={i}
              className="rounded-md border border-slate-200 bg-slate-50 p-2"
            >
              <MediaPlayer item={m} fallbackAlt={titleText} compact />
              {m.caption && (
                <figcaption className="mt-1.5 text-xs text-slate-600">
                  {localize(m.caption, activeLang)}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {Boolean(beat.audioCue?.src && String(beat.audioCue.src).trim()) && (
        <div className="mt-3 space-y-2" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => toggleAudio()}
            aria-pressed={isPlayingAudio}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              isPlayingAudio
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
            }`}
          >
            {isPlayingAudio ? (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{localize(beat.audioCue.label, activeLang) || 'Audio cue'}</span>
          </button>

          {beat.audioCue.transcript && (
            <details className="text-xs rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <summary className="cursor-pointer font-medium text-teal-800 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded">
                Audio transcript
              </summary>
              <p className="mt-1.5 text-slate-700 leading-relaxed whitespace-pre-line">
                {localize(beat.audioCue.transcript, activeLang)}
              </p>
            </details>
          )}
        </div>
      )}

      {(beat.hotspots?.length > 0 || manifestHotspots.length > 0) && (() => {
        const allHotspots = [...(beat.hotspots || []), ...manifestHotspots];
        const activeAnno = isActive
          ? allHotspots.find((hs, idx) => (hs.id || `${beat.id}-hs-${idx}`) === activeHotspotId)
          : null;
        return (
          <div className="mt-3 space-y-2" onClick={(e) => e.stopPropagation()}>
            <span className="font-mono uppercase tracking-wider text-[10px] font-semibold text-teal-800 block">
              {manifestHotspots.length > 0 ? 'Annotations' : 'Hotspots'} ({allHotspots.length})
            </span>
            <div className="flex flex-wrap gap-1.5">
              {allHotspots.map((hs, idx) => {
                const hsId = hs.id || `${beat.id}-hs-${idx}`;
                const labelText = localize(hs.label, activeLang);
                const fullText = hs.fullText || labelText;
                const isSelected = isActive && activeHotspotId === hsId;
                return (
                  <button
                    key={hsId}
                    type="button"
                    aria-pressed={isSelected}
                    title={fullText}
                    onClick={() => {
                      if (!isActive) onSelect();
                      onFocusHotspot?.(hs.viewState, beat.id, {
                        highlight: true,
                        id: hsId,
                        label: labelText,
                        fullText,
                      });
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      isSelected
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-teal-50 hover:bg-teal-100 border-teal-300 text-teal-900'
                    }`}
                  >
                    <Crosshair
                      className={`w-3 h-3 shrink-0 ${isSelected ? 'text-teal-100' : 'text-teal-700'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate max-w-[240px]">
                      {idx + 1}. {labelText}
                    </span>
                  </button>
                );
              })}
            </div>
            {activeAnno && (
              <div className="rounded-md border border-teal-300 bg-teal-50/80 p-2.5 text-xs text-slate-800 flex items-start justify-between gap-2">
                <p className="leading-relaxed">
                  {activeAnno.fullText || localize(activeAnno.label, activeLang)}
                </p>
                <button
                  type="button"
                  onClick={() => onClearHotspot?.()}
                  aria-label="Hide annotation highlight"
                  title="Hide annotation"
                  className="p-0.5 rounded text-teal-800 hover:bg-teal-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {(beat.prompt?.question || beat.prompt?.focusViewState) && (
        <div
          className="mt-3 rounded-lg border border-amber-300 bg-amber-50/70 p-3 space-y-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start gap-2">
            <HelpCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-slate-800">
              <span className="font-semibold text-amber-900 uppercase tracking-wider text-[10px] font-mono block mb-0.5">
                Look Closer
              </span>
              {beat.prompt.question && (
                <p className="font-medium">{localize(beat.prompt.question, activeLang)}</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {beat.prompt.answer && (
              <button
                type="button"
                onClick={() => setShowPromptAnswer((v) => !v)}
                className="px-2.5 py-1 rounded bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                {showPromptAnswer ? 'Hide Curator Note' : 'Reveal Answer'}
              </button>
            )}
            {beat.prompt.focusViewState && (
              <button
                type="button"
                onClick={() => {
                  if (!isActive) onSelect();
                  onFocusHotspot?.(beat.prompt.focusViewState, beat.id, { highlight: true });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <Crosshair className="w-3 h-3" aria-hidden="true" />
                <span>Show on Stage</span>
              </button>
            )}
          </div>
          {showPromptAnswer && beat.prompt.answer && (
            <p className="text-xs text-slate-700 leading-relaxed pt-1 border-t border-amber-200">
              {localize(beat.prompt.answer, activeLang)}
            </p>
          )}
        </div>
      )}

      {beat.citations?.length > 0 && (
        <ul className="mt-3 pt-2 border-t border-slate-200 flex flex-wrap gap-2.5">
          {beat.citations.map((cit, i) => (
            <li key={i}>
              <a
                href={cit.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:text-teal-950 underline decoration-teal-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
              >
                <span>{cit.label || cit.url}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function NarrativeRail({
  story,
  beats,
  activeBeatId,
  activeBeatIndex,
  railRef,
  registerCardRef,
  onSelectBeat,
  layout,
  activeLang = 'en',
  onFocusHotspot,
  activeHotspotId = null,
  onClearHotspot,
  manifestHotspotsByBeat = {},
}) {
  const progressPct = beats.length > 0 ? Math.round(((activeBeatIndex + 1) / beats.length) * 100) : 0;
  const isFolio = layout === 'folio';

  if (isFolio) {
    return (
      <nav
        ref={railRef}
        part="rail"
        aria-label="Long-form Folio narrative"
        className="h-full overflow-y-auto overscroll-contain story-scroll px-3 sm:px-6 py-4 lg:py-8 pointer-events-auto"
      >
        <div className="space-y-4 lg:space-y-[26vh] pb-12 lg:pb-[36vh]">
          <header className="pointer-events-auto rounded-lg border border-slate-300 bg-white p-4 sm:p-6 shadow-xl space-y-2.5">
            <p className="text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold">
              {story?.institution || 'Digital Exhibition'}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 leading-tight">
              {localize(story?.title, activeLang)}
            </h2>
            {story?.subtitle && (
              <p className="text-xs sm:text-sm leading-relaxed text-slate-800">
                {localize(story.subtitle, activeLang)}
              </p>
            )}
            <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-700 border-t border-slate-200">
              <span>{story?.author || 'Curatorial Team'}</span>
              <span>Scroll narrative ↓</span>
            </div>
          </header>

          {story?.chapters?.map((chapter) => (
            <section key={chapter.id} className="space-y-3 lg:space-y-[28vh]">
              <div className="pointer-events-auto inline-block px-3.5 py-1.5 rounded-md border border-slate-300 bg-white shadow-md">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-900">
                  {localize(chapter.title, activeLang)}
                </h2>
              </div>

              {chapter.beats.map((beat) => {
                const flat = beats.find((b) => b.id === beat.id) || beat;
                return (
                  <BeatCard
                    key={beat.id}
                    beat={flat}
                    isActive={beat.id === activeBeatId}
                    registerRef={registerCardRef(beat.id)}
                    onSelect={() => onSelectBeat(beat.id)}
                    activeLang={activeLang}
                    onFocusHotspot={onFocusHotspot}
                    activeHotspotId={activeHotspotId}
                    onClearHotspot={onClearHotspot}
                    manifestHotspots={manifestHotspotsByBeat[beat.id] || []}
                    isFolio
                  />
                );
              })}
            </section>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav
      ref={railRef}
      part="rail"
      aria-label="Story narrative rail"
      className={`h-full overflow-y-auto overscroll-contain story-scroll p-4 sm:p-5 space-y-5 ${
        layout === 'overlay' ? 'bg-white' : 'bg-slate-50'
      }`}
    >
      <div className="space-y-2.5 pb-3 border-b border-slate-200">
        {story?.subtitle && (
          <p className="text-xs leading-relaxed text-slate-700">{localize(story.subtitle, activeLang)}</p>
        )}
        <div
          className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Reading progress"
        >
          <div
            className="h-full bg-teal-700 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {story?.chapters?.map((chapter) => (
        <section key={chapter.id} className="space-y-3">
          <div className="sticky top-0 z-10 py-1.5 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-800">
              {localize(chapter.title, activeLang)}
            </h2>
          </div>

          <div className="space-y-2.5">
            {chapter.beats.map((beat) => {
              const flat = beats.find((b) => b.id === beat.id) || beat;
              return (
                <BeatCard
                  key={beat.id}
                  beat={flat}
                  isActive={beat.id === activeBeatId}
                  registerRef={registerCardRef(beat.id)}
                  onSelect={() => onSelectBeat(beat.id)}
                  activeLang={activeLang}
                  onFocusHotspot={onFocusHotspot}
                  activeHotspotId={activeHotspotId}
                  onClearHotspot={onClearHotspot}
                  manifestHotspots={manifestHotspotsByBeat[beat.id] || []}
                />
              );
            })}
          </div>
        </section>
      ))}
    </nav>
  );
}
