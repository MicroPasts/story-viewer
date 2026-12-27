import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Compass,
  BookOpen,
  List,
  SlidersHorizontal,
  Maximize2,
  Minimize2,
  Map as MapIcon,
  Share2,
  Check,
  Presentation,
  Globe,
  Type,
  Quote,
} from 'lucide-react';

export function Toolbar({
  storyTitle,
  logos = [],
  activeBeatIndex,
  totalBeats,
  mode,
  isPlaying,
  showToc,
  showAuthorDrawer,
  enableAuthoring = false,
  showChronoView,
  isFullscreen,
  linkCopied = false,
  languages = ['en'],
  activeLang = 'en',
  showReadingSettings = false,
  onChangeLang,
  onToggleReadingSettings,
  onOpenCite,
  onPrev,
  onNext,
  onTogglePlay,
  onToggleMode,
  onToggleToc,
  onToggleAuthorDrawer,
  onToggleChronoView,
  onShareBeat,
  onTogglePresentation,
  onToggleFullscreen,
}) {
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <header
      part="toolbar"
      role="banner"
      className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 border-b border-slate-200 bg-white z-20 shrink-0"
    >
      {/* Left: TOC + Story Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onToggleToc}
          aria-expanded={showToc}
          aria-controls="story-toc-dialog"
          aria-label="Toggle table of contents (M)"
          title="Table of contents (M)"
          className={`p-2 rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${
            showToc
              ? 'border-teal-700 bg-teal-50 text-teal-900'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          <List className="w-4 h-4" aria-hidden="true" />
        </button>

        {logos.length > 0 && (
          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            {logos.slice(0, 3).map((logo, idx) => {
              const img = (
                <img
                  src={logo.url}
                  alt={logo.alt || 'Institutional logo'}
                  className="h-6 max-w-[88px] object-contain"
                />
              );
              return logo.href ? (
                <a key={idx} href={logo.href} target="_blank" rel="noopener noreferrer" className="shrink-0">
                  {img}
                </a>
              ) : (
                <span key={idx} className="shrink-0">
                  {img}
                </span>
              );
            })}
          </div>
        )}

        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 truncate">
            {storyTitle || 'Heritage Story'}
          </h1>
          <p className="text-[11px] font-mono text-slate-600">
            Beat {totalBeats > 0 ? pad(activeBeatIndex + 1) : '00'} / {pad(totalBeats)}
          </p>
        </div>
      </div>

      {/* Center: Transport */}
      <div className="flex items-center gap-1" role="group" aria-label="Story navigation">
        <button
          type="button"
          onClick={onPrev}
          disabled={activeBeatIndex <= 0}
          aria-label="Previous beat (K or Arrow Up)"
          title="Previous beat (K)"
          className="p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause guided tour (Space)' : 'Play guided tour (Space)'}
          title={isPlaying ? 'Pause tour (Space)' : 'Autoplay tour (Space)'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${
            isPlaying
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Tour'}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={activeBeatIndex >= totalBeats - 1}
          aria-label="Next beat (J or Arrow Down)"
          title="Next beat (J)"
          className="p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Right: ChronoMap, Guided/Freeform, Authoring, Fullscreen */}
      <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={onToggleChronoView}
          aria-pressed={showChronoView}
          aria-label="Toggle whole-story ChronoManifest map view"
          title="View entire story in ChronoManifest"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${
            showChronoView
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
          }`}
        >
          <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">{showChronoView ? 'Story View' : 'ChronoMap'}</span>
        </button>

        <div
          role="group"
          aria-label="Story mode (E)"
          className="inline-flex rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs"
        >
          <button
            type="button"
            onClick={() => mode !== 'guided' && onToggleMode()}
            aria-pressed={mode === 'guided'}
            title="Guided narrative mode (E)"
            className={`flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              mode === 'guided'
                ? 'bg-teal-700 text-white font-semibold shadow-sm'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Guided</span>
          </button>
          <button
            type="button"
            onClick={() => mode !== 'freeform' && onToggleMode()}
            aria-pressed={mode === 'freeform'}
            title="Freeform explore mode (E)"
            className={`flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              mode === 'freeform'
                ? 'bg-teal-700 text-white font-semibold shadow-sm'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Freeform</span>
          </button>
        </div>

        {enableAuthoring && (
          <button
            type="button"
            onClick={onToggleAuthorDrawer}
            aria-expanded={showAuthorDrawer}
            aria-label="Toggle curator view-state authoring drawer"
            title="Curator ViewState Capture"
            className={`p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${
              showAuthorDrawer
                ? 'border-teal-700 bg-teal-50 text-teal-900'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        {languages.length > 1 && (
          <div className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md border border-slate-300 bg-white text-xs text-slate-700">
            <Globe className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <select
              aria-label="Exhibition language"
              value={activeLang}
              onChange={(e) => onChangeLang?.(e.target.value)}
              className="bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer"
            >
              {languages.map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          type="button"
          onClick={onToggleReadingSettings}
          aria-expanded={showReadingSettings}
          aria-label="Reading and accessibility settings"
          title="Reading settings (text size, spacing, contrast)"
          className={`inline-flex p-1.5 sm:p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${
            showReadingSettings
              ? 'border-teal-700 bg-teal-50 text-teal-900'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Type className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenCite}
          aria-label="Cite this exhibition"
          title="Cite this exhibition (APA, Chicago, BibTeX)"
          className="inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          <Quote className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onShareBeat}
          aria-label="Copy shareable link to current beat"
          title={linkCopied ? 'Link copied!' : 'Copy link to this beat'}
          className="inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          {linkCopied ? (
            <Check className="w-4 h-4 text-teal-700" aria-hidden="true" />
          ) : (
            <Share2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onTogglePresentation}
          aria-label="Enter presentation mode (P)"
          title="Presentation / Kiosk mode (P)"
          className="hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          <Presentation className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          className="hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
