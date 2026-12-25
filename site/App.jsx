import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Layers } from 'lucide-react';
import { DEMO_STORY, validateStoryManifest } from '@micropasts/story-viewer';
import { StoryEditor } from './components/StoryEditor';
import { MICROPASTS_LOGO_URL } from './components/SiteNav';

export default function App({ enableBuilder = true }) {
  const viewerRef = useRef(null);
  const initialTab =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('tab') === 'builder'
      ? 'builder'
      : 'viewer';
  const showBuilder =
    Boolean(enableBuilder) ||
    (typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('builder') === 'true');
  const [storyObj, setStoryObj] = useState(DEMO_STORY);
  const [layout, setLayout] = useState('folio');
  const [mode, setMode] = useState('guided');
  const [activeTab, setActiveTab] = useState(initialTab);
  const [jsonInput, setJsonInput] = useState(() => JSON.stringify(DEMO_STORY, null, 2));
  const [jsonStatus, setJsonStatus] = useState({ ok: true, message: 'Loaded British Museum Egyptian demo story.' });
  const [activeBeatLog, setActiveBeatLog] = useState('beat-1');

  useEffect(() => {
    const titles = {
      viewer: 'Full-Screen Exhibition Demo — MicroPasts Story Viewer',
      builder: 'Story Builder — MicroPasts Story Viewer',
      manifest: 'Raw JSON Manifest Editor — MicroPasts Story Viewer',
    };
    document.title = titles[activeTab] || titles.viewer;
  }, [activeTab]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;
    el.storyData = DEMO_STORY;

    const onBeat = (e) => setActiveBeatLog(e.detail?.beat?.id || '');
    const onMode = (e) => setMode(e.detail?.mode || 'guided');
    el.addEventListener('beat-change', onBeat);
    el.addEventListener('mode-change', onMode);
    return () => {
      el.removeEventListener('beat-change', onBeat);
      el.removeEventListener('mode-change', onMode);
    };
  }, []);

  const applyCustomJson = (text) => {
    setJsonInput(text);
    try {
      const parsed = JSON.parse(text);
      const check = validateStoryManifest(parsed);
      if (!check.valid) {
        setJsonStatus({ ok: false, message: check.errors.join(' ') });
        return;
      }
      if (viewerRef.current) {
        viewerRef.current.storyData = parsed;
      }
      setStoryObj(parsed);
      setJsonStatus({
        ok: true,
        message: `Loaded "${typeof parsed.title === 'string' ? parsed.title : parsed.title?.en || 'Story'}" (${check.warnings.length} warnings).`,
      });
    } catch (err) {
      setJsonStatus({ ok: false, message: err.message });
    }
  };

  const handleFileDrop = async (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const text = await file.text();
    applyCustomJson(text);
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-slate-50 text-slate-900">
      {/* Slim Full-Screen Demo Bar */}
      <header className="border-b border-slate-200 bg-white px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0 z-30">
        <div className="flex items-center gap-2 min-w-0">
          <a
            href="./index.html"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-tight text-slate-900 hover:text-teal-800 transition-colors"
            title="Back to MicroPasts Story Viewer overview"
          >
            <img
              src={MICROPASTS_LOGO_URL}
              alt="MicroPasts"
              className="h-6 w-auto object-contain rounded-sm shrink-0"
            />
            <span className="hidden sm:inline">Story Viewer</span>
          </a>
          <span className="text-slate-300 hidden md:inline">|</span>
          <a
            href="./index.html"
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Index</span>
          </a>
          <a
            href="./docs.html"
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Docs</span>
          </a>
          <span className="text-[11px] text-slate-400 font-mono hidden lg:inline ml-1">
            Active: {activeBeatLog}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs overflow-x-auto max-w-full">
          <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
            {[
              { id: 'viewer', label: 'Full-Screen Stage' },
              ...(showBuilder ? [{ id: 'builder', label: 'Story Builder' }] : []),
              { id: 'manifest', label: 'Raw JSON' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-teal-700 text-white font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Layout mode"
            value={layout}
            onChange={(e) => setLayout(e.target.value)}
            className="px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-800 text-xs"
          >
            <option value="folio">folio</option>
            <option value="split-left">split-left</option>
            <option value="split-right">split-right</option>
            <option value="overlay">overlay</option>
            <option value="minimal">minimal</option>
          </select>

          <button
            type="button"
            onClick={() => setMode((m) => (m === 'guided' ? 'freeform' : 'guided'))}
            className="px-2.5 py-1 rounded-md border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 font-medium text-xs"
          >
            {mode}
          </button>
        </div>
      </header>

      {/* Edge-to-Edge Main Stage */}
      <main
        className={`flex-1 min-h-0 relative overflow-hidden ${
          activeTab === 'viewer' ? 'p-0' : 'p-2 sm:p-4'
        }`}
      >
        <h1 className="sr-only">
          {activeTab === 'builder'
            ? 'Story Builder — MicroPasts Story Viewer'
            : activeTab === 'manifest'
            ? 'Raw JSON Manifest Editor — MicroPasts Story Viewer'
            : 'Full-Screen Exhibition Demo — MicroPasts Story Viewer'}
        </h1>
        <div className={activeTab === 'viewer' ? 'w-full h-full' : 'hidden'}>
          <micropasts-story-viewer
            ref={viewerRef}
            theme="light"
            layout={layout}
            mode={mode}
            style={{ display: 'block', height: '100%', width: '100%' }}
          ></micropasts-story-viewer>
        </div>

        {showBuilder && activeTab === 'builder' && (
          <StoryEditor
            story={storyObj}
            onApplyStory={(next) => {
              setStoryObj(next);
              setJsonInput(JSON.stringify(next, null, 2));
              if (viewerRef.current) {
                viewerRef.current.storyData = next;
              }
            }}
            onPreviewInViewer={(beatId) => {
              setActiveTab('viewer');
              requestAnimationFrame(() => {
                if (viewerRef.current) {
                  viewerRef.current.storyData = structuredClone(storyObj);
                  if (beatId) {
                    viewerRef.current.initialBeat = beatId;
                  }
                }
              });
            }}
          />
        )}

        {activeTab === 'manifest' && (
          <section
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="h-full max-w-5xl mx-auto rounded-lg border border-slate-200 bg-white p-5 flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold">Load Your Own story.json</h2>
                <p className="text-xs text-slate-500">
                  Paste or drag-and-drop a <code>story.json</code> manifest below to validate and preview live.
                </p>
              </div>
              <span
                className={`text-xs font-mono px-2.5 py-1 rounded ${
                  jsonStatus.ok
                    ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/30'
                    : 'bg-rose-500/15 text-rose-700 border border-rose-500/30'
                }`}
              >
                {jsonStatus.message}
              </span>
            </div>

            <textarea
              value={jsonInput}
              onChange={(e) => applyCustomJson(e.target.value)}
              className="flex-1 w-full rounded-md bg-slate-50 border border-slate-200 p-3 font-mono text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </section>
        )}
      </main>
    </div>
  );
}
