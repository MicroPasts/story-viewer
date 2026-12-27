import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X, PanelLeftClose, PanelLeftOpen, ArrowRight, Minimize2 } from 'lucide-react';
import { useStoryEngine } from '../hooks/useStoryEngine';
import { useScrollSync } from '../hooks/useScrollSync';
import { DEMO_STORY } from '../utils/demoStory';
import { Toolbar } from './Toolbar';
import { NarrativeRail } from './NarrativeRail';
import { StageHost } from './StageHost';
import { ModeBanner } from './ModeBanner';
import { TimelineStrip } from './TimelineStrip';
import { BeatAuthorDrawer } from './BeatAuthorDrawer';
import { AudioGuideBar } from './AudioGuideBar';
import { CitationModal } from './CitationModal';
import { ChronoStage } from '../adapters/stages/ChronoStage';
import { localize, normalizeThemeVars } from '../schema/storyManifest';

export function StoryViewer({
  src = '',
  storyData = null,
  theme = 'light',
  themeVars = null,
  layout = 'split-left',
  mode: initialMode = 'guided',
  initialBeat = '',
  syncHash = true,
  enableAuthoring = false,
  className = '',
  onStoryLoaded,
  onBeatChange,
  onModeChange,
  onViewStateCaptured,
  onStoryError,
}) {
  const rootRef = useRef(null);
  const railRef = useRef(null);

  const [themePref, setThemePref] = useState(theme || 'auto');
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );
  const [showToc, setShowToc] = useState(false);
  const [showAuthorDrawer, setShowAuthorDrawer] = useState(false);
  const [showChronoView, setShowChronoView] = useState(false);
  const [folioCollapsed, setFolioCollapsed] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [heroDismissed, setHeroDismissed] = useState(Boolean(initialBeat));
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [activeLang, setActiveLang] = useState('en');
  const [showReadingSettings, setShowReadingSettings] = useState(false);
  const [textScale, setTextScale] = useState(100);
  const [relaxedSpacing, setRelaxedSpacing] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [showCitationModal, setShowCitationModal] = useState(false);
  const [hotspotTarget, setHotspotTarget] = useState(null);
  const [manifestHotspotsByBeat, setManifestHotspotsByBeat] = useState({});

  const handleManifestHotspots = useCallback((beatId, hotspots) => {
    if (!beatId || !Array.isArray(hotspots)) return;
    setManifestHotspotsByBeat((prev) => ({ ...prev, [beatId]: hotspots }));
  }, []);

  useEffect(() => {
    setThemePref(theme || 'auto');
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setSystemDark(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const effectiveSource = useMemo(() => {
    if (storyData) return { storyData, src: '' };
    if (src) return { storyData: null, src };
    return { storyData: DEMO_STORY, src: '' };
  }, [src, storyData]);

  const {
    story,
    beats,
    activeBeat,
    activeBeatIndex,
    loading,
    error,
    mode,
    isPlaying,
    liveViewState,
    setIsPlaying,
    setMode,
    goToBeat,
    nextBeat,
    prevBeat,
    returnToNarrative,
    handleStageInteraction,
  } = useStoryEngine({
    src: effectiveSource.src,
    storyData: effectiveSource.storyData,
    initialBeat,
    initialMode,
    syncHash,
    onStoryLoaded,
    onBeatChange,
    onModeChange,
    onStoryError,
  });

  const resolvedTheme = 'light';

  const mergedThemeVars = useMemo(() => {
    const fromStory = normalizeThemeVars(story?.themeVars);
    const fromProp = normalizeThemeVars(themeVars);
    return { ...fromStory, ...fromProp };
  }, [story?.themeVars, themeVars]);

  const hasCustomAccent = Boolean(
    mergedThemeVars['--sv-accent'] ||
      mergedThemeVars['--sv-accent-ink'] ||
      mergedThemeVars['--sv-accent-soft']
  );
  const hasCustomMuted = Boolean(mergedThemeVars['--sv-text-muted']);

  const handleFocusHotspot = useCallback(
    (nextViewState, beatId, { highlight = false, id = null, label = '', fullText = '' } = {}) => {
      if (!nextViewState || typeof nextViewState !== 'object') return;
      setHotspotTarget((prev) => ({
        beatId: beatId || activeBeat?.id || null,
        viewState: nextViewState,
        highlight: Boolean(highlight),
        id,
        label,
        fullText,
        nonce: (prev?.nonce || 0) + 1,
      }));
    },
    [activeBeat?.id]
  );

  const handleClearHotspot = useCallback(() => {
    setHotspotTarget(null);
  }, []);

  const activeHotspotId =
    hotspotTarget && hotspotTarget.beatId === activeBeat?.id ? hotspotTarget.id : null;

  const effectiveViewState = useMemo(() => {
    if (hotspotTarget && hotspotTarget.beatId === activeBeat?.id) {
      return {
        ...(liveViewState || {}),
        ...hotspotTarget.viewState,
        _highlightRegion: hotspotTarget.highlight,
        _activeAnnotationText: hotspotTarget.fullText || '',
        _activeAnnotationLabel: hotspotTarget.label || '',
        _focusNonce: hotspotTarget.nonce,
      };
    }
    return liveViewState;
  }, [liveViewState, hotspotTarget, activeBeat?.id]);

  const handleShareBeat = useCallback(async () => {
    if (typeof window === 'undefined' || !activeBeat) return;
    const url = `${window.location.origin}${window.location.pathname}#beat=${encodeURIComponent(activeBeat.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      // Clipboard may be restricted
    }
  }, [activeBeat]);

  const resolvedLayout = layout || story?.layout || 'split-left';
  const beatIds = useMemo(() => beats.map((b) => b.id), [beats]);

  const { registerCardRef, scrollToBeat } = useScrollSync({
    containerRef: railRef,
    beatIds,
    activeBeatId: activeBeat?.id,
    enabled: resolvedLayout !== 'minimal' && !folioCollapsed && !showChronoView,
    layoutKey: `${resolvedLayout}:${folioCollapsed}:${showChronoView}`,
    onSelectBeat: (id) => {
      setHotspotTarget(null);
      goToBeat(id, { snapToGuided: true });
    },
  });

  const handleSelectBeat = useCallback(
    (idOrIndex) => {
      setHotspotTarget(null);
      goToBeat(idOrIndex, { snapToGuided: true });
      const target =
        typeof idOrIndex === 'number' ? beats[idOrIndex] : beats.find((b) => b.id === idOrIndex);
      if (target) {
        scrollToBeat(target.id);
      }
    },
    [goToBeat, beats, scrollToBeat]
  );

  const handleReturnToNarrative = useCallback(() => {
    setHotspotTarget(null);
    returnToNarrative();
  }, [returnToNarrative]);

  const handleKeyDown = useCallback(
    (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        nextBeat();
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        prevBeat();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setShowToc((v) => !v);
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setMode(mode === 'guided' ? 'freeform' : 'guided', 'keyboard');
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReturnToNarrative();
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setPresentationMode((v) => !v);
      } else if (e.key === 'Escape') {
        setShowToc(false);
        setShowAuthorDrawer(false);
        setPresentationMode(false);
      }
    },
    [nextBeat, prevBeat, setIsPlaying, setMode, mode, handleReturnToNarrative]
  );

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemePref(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme]);

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label={localize(story?.title, activeLang) || 'MicroPasts Story Viewer'}
      className={`${resolvedTheme === 'dark' ? 'dark' : ''} w-full h-full flex flex-col focus:outline-none overscroll-contain ${className}`}
    >
      <div
        part="root"
        style={Object.keys(mergedThemeVars).length > 0 ? mergedThemeVars : undefined}
        className={`story-root w-full h-full flex flex-col bg-slate-50 text-slate-900 border border-slate-200 rounded-lg overflow-hidden shadow-sm relative overscroll-contain ${
          hasCustomAccent ? 'has-sv-accent' : ''
        } ${hasCustomMuted ? 'has-sv-text-muted' : ''} ${
          highContrast ? 'contrast-125' : ''
        } ${relaxedSpacing ? 'leading-loose tracking-wide' : ''} ${
          textScale === 115 ? 'story-scale-115' : textScale === 130 ? 'story-scale-130' : ''
        } ${story?.accent && story.accent !== 'teal' ? `story-accent-${story.accent}` : ''} ${
          story?.font ? `story-font-${story.font}` : 'story-font-inter'
        }`}
      >
        {/* Screen-reader live announcement for beat changes */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {activeBeat
            ? `Beat ${activeBeatIndex + 1} of ${beats.length}: ${localize(activeBeat.title, activeLang)}`
            : ''}
        </div>
        {/* Opening Cover Splash (when story.hero is defined) */}
        {story?.hero && !heroDismissed && (
          <div
            part="hero"
            role="dialog"
            aria-label={localize(story.title, activeLang)}
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900 text-white overflow-hidden"
          >
            {story.hero.image && (
              <img
                src={story.hero.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-105"
              />
            )}
            <div
              className="absolute inset-0 bg-slate-950 transition-opacity"
              style={{
                opacity:
                  story.hero.overlayOpacity !== undefined
                    ? Math.max(0, Math.min(95, Number(story.hero.overlayOpacity))) / 100
                    : 0.7,
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5">
              {story.logos?.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-4 pb-1">
                  {story.logos.map((logo, idx) => (
                    <img
                      key={idx}
                      src={logo.url}
                      alt={logo.alt || 'Institutional logo'}
                      className="max-w-full h-auto rounded bg-white/90 px-2 py-1 shadow-sm"
                    />
                  ))}
                </div>
              )}
              <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-xs font-mono uppercase tracking-widest">
                {localize(story.hero.badge, activeLang) || story.institution || 'Digital Exhibition'}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {localize(story.title, activeLang)}
              </h1>
              {story.subtitle && (
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto">
                  {localize(story.subtitle, activeLang)}
                </p>
              )}
              <div className="text-xs font-mono text-slate-300">
                {beats.length} Plates · ~{Math.max(2, Math.ceil(beats.length * 0.8))} min read
                {story.author ? ` · ${story.author}` : ''}
          </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setHeroDismissed(true);
                    handleSelectBeat(0);
                    requestAnimationFrame(() => {
                      railRef.current?.scrollTo?.({ top: 0, behavior: 'auto' });
                    });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  <span>{localize(story.hero.ctaLabel, activeLang) || 'Begin Exhibition'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                {activeBeatIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setHeroDismissed(true);
                      if (activeBeat?.id) {
                        requestAnimationFrame(() => scrollToBeat(activeBeat.id));
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  >
                    <span>
                      Resume Plate {String(activeBeatIndex + 1).padStart(2, '0')}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Presentation Mode Floating Exit Pill */}
        {presentationMode && (
          <button
            type="button"
            onClick={() => setPresentationMode(false)}
            className="absolute top-3 right-3 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exit Presentation (Esc)</span>
          </button>
        )}

        {!presentationMode && (
          <Toolbar
            storyTitle={localize(story?.title, activeLang)}
            logos={story?.logos || []}
            activeBeatIndex={activeBeatIndex}
            totalBeats={beats.length}
            mode={mode}
            isPlaying={isPlaying}
            showToc={showToc}
            showAuthorDrawer={showAuthorDrawer}
            enableAuthoring={enableAuthoring}
            showChronoView={showChronoView}
            isFullscreen={isFullscreen}
            linkCopied={linkCopied}
            languages={story?.languages || ['en']}
            activeLang={activeLang}
            showReadingSettings={showReadingSettings}
            onChangeLang={setActiveLang}
            onToggleReadingSettings={() => setShowReadingSettings((v) => !v)}
            onOpenCite={() => setShowCitationModal(true)}
            onPrev={prevBeat}
            onNext={nextBeat}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onToggleMode={() =>
              mode === 'freeform' ? handleReturnToNarrative() : setMode('freeform', 'toolbar')
            }
            onToggleToc={() => setShowToc((v) => !v)}
            onToggleAuthorDrawer={() => setShowAuthorDrawer((v) => !v)}
            onToggleChronoView={() => setShowChronoView((v) => !v)}
            onShareBeat={handleShareBeat}
            onTogglePresentation={() => setPresentationMode(true)}
            onToggleFullscreen={toggleFullscreen}
          />
        )}

        {showReadingSettings && (
          <div
            role="dialog"
            aria-label="Reading and accessibility settings"
            className="absolute top-14 right-4 z-50 w-64 rounded-lg border border-slate-300 bg-white shadow-xl p-3.5 space-y-3 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-semibold text-slate-900">Reading Settings</span>
              <button
                type="button"
                onClick={() => setShowReadingSettings(false)}
                aria-label="Close reading settings"
                className="p-0.5 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-medium text-slate-600">Text Size</span>
              <div className="grid grid-cols-3 gap-1">
                {[100, 115, 130].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTextScale(sz)}
                    className={`py-1 rounded border font-semibold ${
                      textScale === sz
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sz}%
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-700">Relaxed line spacing</span>
              <input
                type="checkbox"
                checked={relaxedSpacing}
                onChange={(e) => setRelaxedSpacing(e.target.checked)}
                className="accent-teal-700"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-700">High contrast</span>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="accent-teal-700"
              />
            </label>
          </div>
        )}

        <CitationModal
          isOpen={showCitationModal}
          story={story}
          activeBeat={activeBeat}
          activeLang={activeLang}
          onClose={() => setShowCitationModal(false)}
        />

        {showToc && story && (
          <div
            id="story-toc-dialog"
            role="dialog"
            aria-label="Table of contents"
            className="absolute top-14 left-4 z-50 w-80 max-w-[calc(100%-2rem)] max-h-[70%] overflow-y-auto overscroll-contain story-scroll rounded-lg border border-slate-300 bg-white shadow-2xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800">
                Table of Contents
              </h2>
              <button
                type="button"
                onClick={() => setShowToc(false)}
                aria-label="Close table of contents"
                className="p-1 rounded text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {story.chapters.map((ch) => (
              <div key={ch.id} className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">{localize(ch.title, activeLang)}</p>
                <ul className="space-y-1 pl-2 border-l-2 border-slate-200">
                  {ch.beats.map((b) => {
                    const active = b.id === activeBeat?.id;
                    return (
                      <li key={b.id}>
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectBeat(b.id);
                            setShowToc(false);
                          }}
                          className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                            active
                              ? 'bg-teal-50 text-teal-900 font-semibold'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {localize(b.title, activeLang)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
          </div>
            ))}
          </div>
        )}

        <main className="flex-1 min-h-0 overflow-hidden relative flex flex-col lg:flex-row">
          {showChronoView && story ? (
            <div className="w-full h-full relative z-0 isolate">
              <ChronoStage
                story={story}
                beat={{ id: 'story-chrono', title: story.title, viewer: 'chrono', src: '', data: null }}
                viewState={{}}
                theme={resolvedTheme}
                onInteraction={handleStageInteraction}
                onManifestHotspots={handleManifestHotspots}
              />
            </div>
          ) : (
            <>
          {loading && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#faf8f5]/85 dark:bg-[#111113]/85 backdrop-blur-sm text-sm font-medium">
              Loading story manifest…
            </div>
          )}

          {error && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-6 bg-[#faf8f5]/95 dark:bg-[#111113]/95">
              <div className="max-w-md rounded border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-5 text-rose-800 dark:text-rose-200 text-sm">
                <p className="font-semibold">Unable to load story</p>
                <p className="mt-1 text-xs opacity-90">{error}</p>
          </div>
            </div>
          )}

          {resolvedLayout === 'split-left' && (
            <div className="w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-r border-slate-200 dark:border-slate-800 shrink-0 order-2 lg:order-1">
              <NarrativeRail
                story={story}
                beats={beats}
                activeBeatId={activeBeat?.id}
                activeBeatIndex={activeBeatIndex}
                railRef={railRef}
                registerCardRef={registerCardRef}
                onSelectBeat={handleSelectBeat}
                layout={resolvedLayout}
                activeLang={activeLang}
                onFocusHotspot={handleFocusHotspot}
                activeHotspotId={activeHotspotId}
                onClearHotspot={handleClearHotspot}
                manifestHotspotsByBeat={manifestHotspotsByBeat}
              />
            </div>
          )}

          <div className="flex-1 min-h-0 overflow-hidden relative order-1 lg:order-2 flex flex-col lg:block overscroll-contain">
            <div className="relative z-0 flex-1 min-h-0 lg:w-full lg:h-full isolate">
              <StageHost
                story={story}
                beat={activeBeat}
                viewState={effectiveViewState}
                theme={resolvedTheme}
                mode={mode}
                layout={resolvedLayout === 'folio' && folioCollapsed ? 'minimal' : resolvedLayout}
                activeLang={activeLang}
                onInteraction={handleStageInteraction}
                onManifestHotspots={handleManifestHotspots}
              />
            </div>

            {resolvedLayout === 'folio' && folioCollapsed && (
              <button
                type="button"
                onClick={() => setFolioCollapsed(false)}
                aria-label="Show story narrative panel"
                className="absolute top-3 left-3 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-teal-700 bg-white hover:bg-teal-50 text-slate-950 text-xs font-semibold shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <PanelLeftOpen className="w-4 h-4 text-teal-800" />
                <span>Show story</span>
                <span className="font-mono text-[10px] text-teal-800 font-bold">
                  {String(activeBeatIndex + 1).padStart(2, '0')}/{String(beats.length).padStart(2, '0')}
                </span>
              </button>
            )}

            {resolvedLayout === 'folio' && !folioCollapsed && (
              <div className="relative w-full h-[42%] shrink-0 lg:h-full lg:absolute lg:inset-y-0 lg:left-0 lg:w-[440px] xl:w-[480px] z-30 pointer-events-auto border-t lg:border-t-0 border-slate-300 bg-slate-50 lg:bg-transparent lg:bg-gradient-to-r lg:from-slate-900/20 lg:via-slate-900/10 lg:to-transparent overflow-hidden">
                <button
                  type="button"
                  onClick={() => setFolioCollapsed(true)}
                  aria-label="Collapse story narrative panel"
                  title="Collapse story panel"
                  className="absolute top-2.5 right-3 z-40 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:border-teal-700 text-slate-900 text-[11px] font-semibold shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <PanelLeftClose className="w-3.5 h-3.5 text-teal-800" />
                  <span>Hide</span>
                </button>
                <NarrativeRail
                  story={story}
                  beats={beats}
                  activeBeatId={activeBeat?.id}
                  activeBeatIndex={activeBeatIndex}
                  railRef={railRef}
                  registerCardRef={registerCardRef}
                  onSelectBeat={handleSelectBeat}
                  layout={resolvedLayout}
                  activeLang={activeLang}
                  onFocusHotspot={handleFocusHotspot}
                  activeHotspotId={activeHotspotId}
                  onClearHotspot={handleClearHotspot}
                  manifestHotspotsByBeat={manifestHotspotsByBeat}
                />
          </div>
            )}

            {resolvedLayout === 'overlay' && (
              <div className="w-full h-[42%] shrink-0 lg:h-[52%] lg:absolute lg:bottom-4 lg:left-4 lg:right-auto lg:w-[390px] lg:rounded-lg border-t lg:border-2 border-slate-300 bg-white shadow-2xl overflow-hidden z-30">
                <NarrativeRail
                  story={story}
                  beats={beats}
                  activeBeatId={activeBeat?.id}
                  activeBeatIndex={activeBeatIndex}
                  railRef={railRef}
                  registerCardRef={registerCardRef}
                  onSelectBeat={handleSelectBeat}
                  layout={resolvedLayout}
                  activeLang={activeLang}
                  onFocusHotspot={handleFocusHotspot}
                  activeHotspotId={activeHotspotId}
                  onClearHotspot={handleClearHotspot}
                  manifestHotspotsByBeat={manifestHotspotsByBeat}
                />
          </div>
            )}
          </div>

          {resolvedLayout === 'split-right' && (
            <div className="w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 shrink-0 order-3">
              <NarrativeRail
                story={story}
                beats={beats}
                activeBeatId={activeBeat?.id}
                activeBeatIndex={activeBeatIndex}
                railRef={railRef}
                registerCardRef={registerCardRef}
                onSelectBeat={handleSelectBeat}
                layout={resolvedLayout}
                activeLang={activeLang}
                onFocusHotspot={handleFocusHotspot}
                activeHotspotId={activeHotspotId}
                onClearHotspot={handleClearHotspot}
                manifestHotspotsByBeat={manifestHotspotsByBeat}
              />
            </div>
          )}
            </>
          )}
          {!showChronoView && beats.length > 1 && (
            <nav
              aria-label="Beat progress"
              className="hidden xl:flex flex-col gap-2 absolute right-3 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-white border border-slate-300 shadow-lg"
            >
              {beats.map((b, idx) => {
                const active = idx === activeBeatIndex;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectBeat(b.id)}
                    title={`${idx + 1}. ${localize(b.title, activeLang)}`}
                    aria-label={`Jump to beat ${idx + 1}: ${localize(b.title, activeLang)}`}
                    aria-current={active ? 'step' : undefined}
                    className={`w-2.5 h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      active ? 'bg-teal-700 scale-125' : 'bg-slate-300 hover:bg-teal-500'
                    }`}
                  />
                );
              })}
            </nav>
          )}
        </main>

        {!presentationMode && (
          <AudioGuideBar
            audioGuide={story?.audioGuide}
            activeBeat={activeBeat}
            onAutoAdvance={nextBeat}
          />
        )}

        {!presentationMode && (
          <TimelineStrip
            timeline={story?.timeline}
            beats={beats}
            activeBeat={activeBeat}
            activeLang={activeLang}
            onSelectBeat={handleSelectBeat}
          />
        )}

        <BeatAuthorDrawer
          isOpen={showAuthorDrawer}
          story={story}
          activeBeat={activeBeat}
          liveViewState={liveViewState}
          onCaptureViewState={onViewStateCaptured}
          onClose={() => setShowAuthorDrawer(false)}
        />
      </div>
    </div>
  );
}
