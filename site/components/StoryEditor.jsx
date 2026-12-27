import React, { useRef, useState } from 'react';
import {
  Plus,
  Trash2,
  Download,
  Upload,
  Copy,
  Check,
  Eye,
  Search,
  MapPin,
  Save,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Columns2,
  Sparkles,
  HelpCircle,
  X,
  Image as ImageIcon,
  Globe,
} from 'lucide-react';
import {
  VIEWER_TYPES,
  LAYOUT_MODES,
  ACCENT_THEMES,
  validateStoryManifest,
  localize,
  getLangText,
  setLangText,
} from '../../src/schema/storyManifest';

const LANGUAGE_PRESETS = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'ar', label: 'العربية' },
  { code: 'cy', label: 'Cymraeg' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'pt', label: 'Português' },
  { code: 'el', label: 'Ελληνικά' },
  { code: 'ja', label: '日本語' },
  { code: 'zh', label: '中文' },
];
import { StoryViewer } from '../../src/components/StoryViewer';
import { buildExhibitionHtml } from '../utils/exportExhibitionHtml';
import { STORY_TEMPLATES } from '../utils/storyTemplates';
import { StoryBrandingPane } from './StoryBrandingPane';
import { RegionBoxPicker } from './RegionBoxPicker';

export function StoryEditor({ story, onApplyStory, onPreviewInViewer }) {
  const fileInputRef = useRef(null);
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const [selectedBeatIdx, setSelectedBeatIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [importError, setImportError] = useState('');
  const [geoQuery, setGeoQuery] = useState('');
  const [geoResults, setGeoResults] = useState([]);
  const [geoLoading, setGeoLoading] = useState(false);
  const [editorPane, setEditorPane] = useState('branding'); // 'branding' | 'beats' | 'events'
  const [dragChapterIdx, setDragChapterIdx] = useState(null);
  const [dragBeatIdx, setDragBeatIdx] = useState(null);
  const [splitPreview, setSplitPreview] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [editLang, setEditLang] = useState('en');
  const [customLangInput, setCustomLangInput] = useState('');

  const languages =
    Array.isArray(story.languages) && story.languages.length > 0
      ? story.languages.map((l) => String(l).toLowerCase())
      : ['en'];
  const primaryLang = languages[0] || 'en';
  const activeEditLang = languages.includes(editLang) ? editLang : primaryLang;
  const isSecondaryLang = activeEditLang !== primaryLang;
  const langTag = activeEditLang.toUpperCase();

  const addLanguage = (rawCode) => {
    const code = String(rawCode || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z-]/g, '')
      .slice(0, 8);
    if (!code) return;
    if (!languages.includes(code)) {
      updateStory((draft) => {
        const nextLangs =
          Array.isArray(draft.languages) && draft.languages.length > 0
            ? [...draft.languages]
            : ['en'];
        if (!nextLangs.includes(code)) nextLangs.push(code);
        draft.languages = nextLangs;
        return draft;
      });
    }
    setEditLang(code);
    setCustomLangInput('');
  };

  const removeLanguage = (code) => {
    if (code === primaryLang || languages.length <= 1) return;
    updateStory((draft) => {
      draft.languages = (draft.languages || ['en']).filter((l) => l !== code);
      return draft;
    });
    if (activeEditLang === code) {
      setEditLang(primaryLang);
    }
  };

  const fieldValue = (val) => getLangText(val, activeEditLang, primaryLang);
  const fieldPlaceholder = (val, fallback = '') => {
    if (isSecondaryLang) {
      const ref = localize(val, primaryLang);
      if (ref) return `${primaryLang.toUpperCase()}: ${ref.slice(0, 90)}${ref.length > 90 ? '…' : ''}`;
    }
    return fallback;
  };
  const nextLocalized = (prev, text) => setLangText(prev, activeEditLang, text, languages);

  const reorderChapters = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
    updateStory((draft) => {
      const [moved] = draft.chapters.splice(fromIdx, 1);
      draft.chapters.splice(toIdx, 0, moved);
      return draft;
    });
    setSelectedChapterIdx(toIdx);
  };

  const reorderBeats = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
    updateStory((draft) => {
      const list = draft.chapters?.[selectedChapterIdx]?.beats;
      if (!list) return draft;
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      return draft;
    });
    setSelectedBeatIdx(toIdx);
  };

  const timelineEvents = story.timeline?.events || [];

  const addTimelineEvent = () => {
    updateStory((draft) => {
      draft.timeline = draft.timeline || { title: 'Provenance Spine', events: [] };
      draft.timeline.events = draft.timeline.events || [];
      draft.timeline.events.push({
        id: `evt-${Date.now()}`,
        date: '2025',
        title: 'New Historical Event',
        actor: '',
        place: '',
      });
      return draft;
    });
    setEditorPane('events');
  };

  const updateTimelineEvent = (idx, patch) => {
    updateStory((draft) => {
      if (draft.timeline?.events?.[idx]) {
        draft.timeline.events[idx] = { ...draft.timeline.events[idx], ...patch };
      }
      return draft;
    });
  };

  const deleteTimelineEvent = (idx) => {
    updateStory((draft) => {
      draft.timeline?.events?.splice(idx, 1);
      return draft;
    });
  };

  const handleGeocode = async () => {
    const q = (geoQuery || activeBeat?.location?.place || '').trim();
    if (!q) return;
    setGeoLoading(true);
    setGeoResults([]);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`,
        { headers: { Accept: 'application/json' } }
      );
      if (res.ok) {
        const data = await res.json();
        setGeoResults(Array.isArray(data) ? data : []);
      }
    } catch {
      setGeoResults([]);
    } finally {
      setGeoLoading(false);
    }
  };

  const chapters = story.chapters || [];
  const activeChapter = chapters[selectedChapterIdx] || chapters[0];
  const beats = activeChapter?.beats || [];
  const activeBeat = beats[selectedBeatIdx] || beats[0];

  const updateStory = (updater) => {
    const next = typeof updater === 'function' ? updater(structuredClone(story)) : updater;
    onApplyStory(next);
  };

  const updateBeat = (patch) => {
    updateStory((draft) => {
      const ch = draft.chapters?.[selectedChapterIdx];
      if (!ch || !ch.beats?.[selectedBeatIdx]) return draft;
      ch.beats[selectedBeatIdx] = { ...ch.beats[selectedBeatIdx], ...patch };
      return draft;
    });
  };

  const addChapter = () => {
    updateStory((draft) => {
      const idx = (draft.chapters?.length || 0) + 1;
      draft.chapters = draft.chapters || [];
      draft.chapters.push({
        id: `ch-${idx}`,
        title: `Chapter ${idx}`,
        beats: [
          {
            id: `beat-${Date.now()}`,
            title: 'New Narrative Beat',
            viewer: 'narrative',
            narrative: 'Write **Markdown** narrative here, or add an image `![Caption](https://...)`.',
            src: '',
            viewState: {},
            media: [],
            citations: [],
          },
        ],
      });
      return draft;
    });
    setSelectedChapterIdx(chapters.length);
    setSelectedBeatIdx(0);
  };

  const addBeat = (viewerType = 'iiif') => {
    const isImage = viewerType === 'image';
    const isSplat = viewerType === 'splat';
    updateStory((draft) => {
      const ch = draft.chapters?.[selectedChapterIdx];
      if (!ch) return draft;
      ch.beats.push({
        id: `beat-${Date.now()}`,
        title: isImage
          ? `Image Section ${ch.beats.length + 1}`
          : isSplat
          ? `Gaussian Splat ${ch.beats.length + 1}`
          : `Beat ${ch.beats.length + 1}`,
        viewer: viewerType,
        narrative: isImage
          ? 'Add curatorial context for this full-bleed image section…'
          : isSplat
          ? 'Explore this 3D Gaussian Splat reconstruction. Drag to orbit or zoom closely to inspect fine surface geometry.'
          : 'Describe this object or viewState…',
        src: '',
        caption: isImage ? 'Add an overlaid caption displayed directly on the image.' : '',
        viewState: isImage
          ? {
              imageFit: 'cover',
              captionPosition: 'bottom-right',
              captionTheme: 'dark',
              overlayTitle: '',
              overlayCredit: '',
            }
          : isSplat
          ? {
              badge: 'SPLAT',
              measureUnit: 'mm',
              paged: false,
            }
          : {},
        media: [],
        citations: [],
      });
      return draft;
    });
    setSelectedBeatIdx(beats.length);
  };

  const deleteBeat = (bIdx) => {
    if (beats.length <= 1) return;
    updateStory((draft) => {
      draft.chapters[selectedChapterIdx].beats.splice(bIdx, 1);
      return draft;
    });
    setSelectedBeatIdx(Math.max(0, bIdx - 1));
  };

  const addMedia = () => {
    const nextMedia = [...(activeBeat?.media || []), { type: 'image', src: '', caption: '' }];
    updateBeat({ media: nextMedia });
  };

  const updateMedia = (mIdx, patch) => {
    const nextMedia = (activeBeat?.media || []).map((m, i) => (i === mIdx ? { ...m, ...patch } : m));
    updateBeat({ media: nextMedia });
  };

  const removeMedia = (mIdx) => {
    const nextMedia = (activeBeat?.media || []).filter((_, i) => i !== mIdx);
    updateBeat({ media: nextMedia });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(story, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateStoryManifest(parsed);
      if (!check.valid) {
        setImportError(check.errors.join(' '));
        return;
      }
      onApplyStory(parsed);
      setSelectedChapterIdx(0);
      setSelectedBeatIdx(0);
    } catch (err) {
      setImportError(err?.message || 'Invalid JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem('micropasts-story-viewer-draft', JSON.stringify(story));
    } catch {
      // ignore storage quota errors
    }
    onApplyStory(structuredClone(story));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const updateChapterTitle = (title) => {
    updateStory((draft) => {
      if (draft.chapters?.[selectedChapterIdx]) {
        const prev = draft.chapters[selectedChapterIdx].title;
        draft.chapters[selectedChapterIdx].title = nextLocalized(prev, title);
      }
      return draft;
    });
  };

  const deleteChapter = () => {
    if (chapters.length <= 1) return;
    updateStory((draft) => {
      draft.chapters.splice(selectedChapterIdx, 1);
      return draft;
    });
    setSelectedChapterIdx(Math.max(0, selectedChapterIdx - 1));
    setSelectedBeatIdx(0);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(story, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${story.id || 'story'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportHtml = () => {
    const html = buildExhibitionHtml(story);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${story.id || 'exhibition'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`h-full ${splitPreview ? 'max-w-[1600px]' : 'max-w-6xl'} mx-auto flex flex-col gap-3 overflow-hidden`}>
      {/* Top Studio Bar */}
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 shadow-xs">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs" role="tablist" aria-label="Story builder sections">
          {[
            { id: 'branding', label: '1. Story & Branding' },
            { id: 'beats', label: `2. Chapters & Beats (${chapters.length})` },
            { id: 'events', label: `3. Events (${timelineEvents.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={editorPane === tab.id}
              onClick={() => setEditorPane(tab.id)}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                editorPane === tab.id
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => setShowHelp((v) => !v)}
            aria-expanded={showHelp}
            className={`px-2.5 py-1.5 rounded-md border text-xs font-medium flex items-center gap-1 transition-colors ${
              showHelp
                ? 'bg-teal-50 border-teal-600 text-teal-800'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
            title="How media hosting and Story Builder work"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Help
          </button>
          <button
            type="button"
            onClick={() => setShowTemplates((v) => !v)}
            className={`px-2.5 py-1.5 rounded-md border text-xs font-medium flex items-center gap-1 transition-colors ${
              showTemplates
                ? 'bg-teal-50 border-teal-600 text-teal-800'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Templates
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1.5 rounded-md border border-slate-300 text-xs font-medium text-slate-700 flex items-center gap-1 hover:bg-slate-100"
          >
            <Upload className="w-3.5 h-3.5" />
            Import
          </button>
          <button
            type="button"
            onClick={() => setSplitPreview((v) => !v)}
            className={`hidden lg:inline-flex px-2.5 py-1.5 rounded-md border text-xs font-medium items-center gap-1 transition-colors ${
              splitPreview
                ? 'bg-teal-700 border-teal-700 text-white'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            Live Split
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-2.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            {saved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="px-2.5 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            JSON
          </button>
          <button
            type="button"
            onClick={handleExportHtml}
            className="px-2.5 py-1.5 rounded-md border border-teal-700 text-teal-800 hover:bg-teal-50 font-semibold text-xs flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            HTML
          </button>
        </div>
      </div>

      {/* Language & Translation Bar */}
      <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 mr-1">
            <Globe className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>Translations:</span>
          </span>
          {languages.map((code) => {
            const active = code === activeEditLang;
            const preset = LANGUAGE_PRESETS.find((p) => p.code === code);
            return (
              <span
                key={code}
                className={`inline-flex items-center rounded-md border transition-colors ${
                  active
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setEditLang(code)}
                  className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide"
                  title={preset ? `${preset.label} (${code})` : code}
                >
                  {code}
                  {code === primaryLang ? ' · base' : ''}
                </button>
                {code !== primaryLang && (
                  <button
                    type="button"
                    onClick={() => removeLanguage(code)}
                    aria-label={`Remove ${code.toUpperCase()} translation`}
                    title={`Remove ${code.toUpperCase()}`}
                    className={`pr-1.5 pl-0.5 py-1 ${
                      active ? 'text-teal-100 hover:text-white' : 'text-slate-400 hover:text-rose-600'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            );
          })}

          <select
            aria-label="Add translation language"
            value=""
            onChange={(e) => {
              if (e.target.value) addLanguage(e.target.value);
            }}
            className="px-2 py-1 rounded-md border border-dashed border-teal-500 bg-teal-50/60 text-teal-900 text-[11px] font-medium cursor-pointer"
          >
            <option value="">+ Add language…</option>
            {LANGUAGE_PRESETS.filter((p) => !languages.includes(p.code)).map((p) => (
              <option key={p.code} value={p.code}>
                {p.label} ({p.code.toUpperCase()})
              </option>
            ))}
          </select>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addLanguage(customLangInput);
            }}
            className="inline-flex items-center gap-1"
          >
            <input
              type="text"
              value={customLangInput}
              onChange={(e) => setCustomLangInput(e.target.value)}
              placeholder="ISO (e.g. pl)"
              aria-label="Custom ISO language code"
              className="w-20 px-2 py-1 rounded-md border border-slate-200 bg-slate-50 font-mono text-[11px]"
            />
            {customLangInput.trim() && (
              <button
                type="submit"
                className="px-2 py-1 rounded-md bg-teal-700 text-white text-[11px] font-semibold"
              >
                Add
              </button>
            )}
          </form>
        </div>

        {isSecondaryLang ? (
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-[11px] font-medium">
            Translating into <strong className="font-mono">{langTag}</strong> — empty fields show{' '}
            <strong className="font-mono">{primaryLang.toUpperCase()}</strong> reference
          </span>
        ) : (
          <span className="text-[11px] text-slate-500">
            Select or add a language above to translate every text field
          </span>
        )}
      </div>

      {showHelp && (
        <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-4 text-xs text-slate-800 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-teal-950 text-sm">
              How Story Builder Works (External Media &amp; Zero-Backend Aggregation)
            </h3>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              aria-label="Close help"
              className="p-1 rounded text-slate-600 hover:bg-teal-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="leading-relaxed text-slate-700">
            <strong>Story Builder does not upload or host media files.</strong> Instead, it acts as a
            zero-backend narrative orchestrator that aggregates external resources already hosted on
            museum servers, IIIF endpoints, or web storage into a single portable{' '}
            <code className="font-mono bg-white px-1 py-0.5 rounded border border-teal-200">story.json</code>{' '}
            or standalone <code className="font-mono bg-white px-1 py-0.5 rounded border border-teal-200">.html</code> exhibition.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="p-2.5 rounded-md bg-white border border-teal-200/80 space-y-1">
              <div className="font-semibold text-teal-900">1. Host Media Externally</div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Link directly to CORS-enabled URLs: IIIF manifests, <code className="font-mono">.glb</code> 3D models,
                Linked Art JSON-LD, images (<code className="font-mono">.jpg/.png/.webp/.svg</code>), YouTube/Vimeo links,
                or audio tracks (<code className="font-mono">.mp3/.ogg</code>).
              </p>
            </div>
            <div className="p-2.5 rounded-md bg-white border border-teal-200/80 space-y-1">
              <div className="font-semibold text-teal-900">2. Curate &amp; Annotate</div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Use Markdown in narratives, add inline glossary terms with{' '}
                <code className="font-mono">[[term|definition]]</code>, and add dates/locations so beats
                appear automatically on the ChronoMap.
              </p>
            </div>
            <div className="p-2.5 rounded-md bg-white border border-teal-200/80 space-y-1">
              <div className="font-semibold text-teal-900">3. Save &amp; Publish</div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Click <strong>JSON</strong> to download your manifest for{' '}
                <code className="font-mono">&lt;micropasts-story-viewer src="..."&gt;</code>, or{' '}
                <strong>HTML</strong> for a self-contained exhibition page.
              </p>
            </div>
          </div>
        </div>
      )}

      {showTemplates && (
        <div className="rounded-lg border border-slate-200 bg-white p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 shrink-0">
          {STORY_TEMPLATES.map((tpl) => {
            const chapterCount = tpl.story.chapters?.length || 0;
            const beatCount = (tpl.story.chapters || []).reduce(
              (acc, ch) => acc + (ch.beats?.length || 0),
              0
            );
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  onApplyStory(structuredClone(tpl.story));
                  setSelectedChapterIdx(0);
                  setSelectedBeatIdx(0);
                  setShowTemplates(false);
                }}
                className="text-left p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-teal-600 hover:bg-teal-50/40 transition-colors flex flex-col justify-between gap-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="text-xs font-semibold text-slate-900">{tpl.name}</div>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 shrink-0">
                      {beatCount} steps
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1 leading-snug">{tpl.description}</div>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  {chapterCount} chapters · {tpl.story.layout || 'split-left'}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {importError && (
        <p className="text-xs text-rose-600 font-mono px-1">{importError}</p>
      )}

      {/* Main Workspace Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden">
      {/* Left: Chapters & Beats Outline (shown when editing beats) */}
      {editorPane === 'beats' && (
      <aside className={`${splitPreview ? 'lg:col-span-3' : 'lg:col-span-4'} rounded-lg border border-slate-200 bg-white p-4 flex flex-col gap-4 overflow-y-auto story-scroll`}>

        {/* Chapters */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              Chapters ({chapters.length})
            </span>
            <button
              type="button"
              onClick={addChapter}
              className="text-[11px] font-medium text-amber-700 dark:text-amber-400 flex items-center gap-1 hover:underline"
            >
              <Plus className="w-3 h-3" /> Add Chapter
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                draggable
                onDragStart={() => setDragChapterIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  reorderChapters(dragChapterIdx, idx);
                  setDragChapterIdx(null);
                }}
                onDragEnd={() => setDragChapterIdx(null)}
                onClick={() => {
                  setSelectedChapterIdx(idx);
                  setSelectedBeatIdx(0);
                }}
                title="Drag to reorder chapter"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs border cursor-grab active:cursor-grabbing ${
                  idx === selectedChapterIdx
                    ? 'border-amber-500 bg-amber-500/15 font-semibold'
                    : 'border-slate-200 dark:border-slate-700'
                } ${dragChapterIdx === idx ? 'opacity-50' : ''}`}
              >
                <GripVertical className="w-3 h-3 text-slate-400 shrink-0" />
                <span>{localize(ch.title, activeEditLang) || `Chapter ${idx + 1}`}</span>
              </button>
            ))}
          </div>

          {activeChapter && (
            <div className="flex items-center gap-1.5 pt-1">
              <input
                type="text"
                aria-label={`Chapter title (${langTag})`}
                value={fieldValue(activeChapter.title)}
                onChange={(e) => updateChapterTitle(e.target.value)}
                placeholder={fieldPlaceholder(activeChapter.title, 'Chapter title for menu…')}
                className="flex-1 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              {chapters.length > 1 && (
                <button
                  type="button"
                  onClick={deleteChapter}
                  aria-label="Delete chapter"
                  title="Delete chapter"
                  className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Beats in Active Chapter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              Beats ({beats.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addBeat('image')}
                className="text-[11px] font-medium text-sky-700 flex items-center gap-1 hover:underline"
                title="Add a full-bleed image section with an overlaid caption"
              >
                <ImageIcon className="w-3 h-3" /> + Image
              </button>
              <button
                type="button"
                onClick={() => addBeat('splat')}
                className="text-[11px] font-medium text-fuchsia-700 flex items-center gap-1 hover:underline"
                title="Add a 3D Gaussian Splat beat (@micropasts/splat-viewer)"
              >
                <Sparkles className="w-3 h-3" /> + Splat
              </button>
              <button
                type="button"
                onClick={() => addBeat('iiif')}
                className="text-[11px] font-medium text-amber-700 dark:text-amber-400 flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3 h-3" /> Add Beat
              </button>
            </div>
          </div>
          <ul className="space-y-1.5">
            {beats.map((b, idx) => (
              <li
                key={b.id}
                draggable
                onDragStart={() => setDragBeatIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  reorderBeats(dragBeatIdx, idx);
                  setDragBeatIdx(null);
                }}
                onDragEnd={() => setDragBeatIdx(null)}
                className={`flex items-center gap-1.5 ${dragBeatIdx === idx ? 'opacity-50' : ''}`}
              >
                <span
                  title="Drag to reorder beat"
                  className="text-slate-400 cursor-grab active:cursor-grabbing shrink-0"
                >
                  <GripVertical className="w-3.5 h-3.5" />
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBeatIdx(idx);
                    setEditorPane('beats');
                  }}
                  className={`flex-1 text-left px-2.5 py-1.5 rounded border text-xs truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    idx === selectedBeatIdx
                      ? 'border-teal-700 bg-teal-50 text-teal-950 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className="font-mono text-[10px] text-teal-800 mr-1.5">
                    {b.viewer}
                  </span>
                  {localize(b.title, activeEditLang)}
                </button>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => reorderBeats(idx, idx - 1)}
                    aria-label={`Move ${localize(b.title)} up`}
                    title="Move up"
                    className="p-1 rounded text-slate-600 hover:bg-slate-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <ArrowUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === beats.length - 1}
                    onClick={() => reorderBeats(idx, idx + 1)}
                    aria-label={`Move ${localize(b.title)} down`}
                    title="Move down"
                    className="p-1 rounded text-slate-600 hover:bg-slate-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <ArrowDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                  {beats.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteBeat(idx)}
                      aria-label={`Delete ${localize(b.title)}`}
                      className="p-1 rounded text-slate-600 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      )}

      {/* Right: Story & Branding OR Active Beat Editor OR Timeline Events Editor */}
      <section
        className={`${
          editorPane === 'beats'
            ? splitPreview
              ? 'lg:col-span-4'
              : 'lg:col-span-8'
            : splitPreview
            ? 'lg:col-span-7'
            : 'lg:col-span-12'
        } rounded-lg border border-slate-200 bg-white p-5 flex flex-col gap-4 overflow-y-auto story-scroll`}
      >
        {editorPane === 'branding' ? (
          <StoryBrandingPane
            story={story}
            updateStory={updateStory}
            editLang={activeEditLang}
            languages={languages}
          />
        ) : editorPane === 'events' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-teal-800">
                  Timeline &amp; Provenance
                </p>
                <h3 className="text-lg font-semibold text-slate-900">
                  Timeline Events ({timelineEvents.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={addTimelineEvent}
                className="px-3 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Event
              </button>
            </div>

            <label className="block text-xs max-w-md">
              <span className="text-[11px] font-medium text-slate-700 inline-flex items-center gap-1.5">
                <span>Timeline Bar Title (shown at the bottom of the viewer)</span>
                <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px]">
                  {langTag}
                </span>
              </span>
              <input
                type="text"
                value={fieldValue(story.timeline?.title)}
                onChange={(e) =>
                  updateStory((d) => ({
                    ...d,
                    timeline: {
                      ...(d.timeline || { events: [] }),
                      title: nextLocalized(d.timeline?.title, e.target.value),
                    },
                  }))
                }
                placeholder={fieldPlaceholder(
                  story.timeline?.title,
                  'e.g., Provenance Spine, Excavation Chronology, Object History'
                )}
                className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </label>

            {timelineEvents.length === 0 ? (
              <p className="text-xs text-slate-500">No timeline events yet. Click &ldquo;Add Event&rdquo; to create one.</p>
            ) : (
              <div className="space-y-2.5">
                {timelineEvents.map((evt, idx) => (
                  <div
                    key={evt.id || idx}
                    className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={evt.date || ''}
                        onChange={(e) => updateTimelineEvent(idx, { date: e.target.value })}
                        placeholder="Date (e.g. 1799)"
                        className="sm:col-span-3 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                      />
                      <input
                        type="text"
                        value={fieldValue(evt.title)}
                        onChange={(e) =>
                          updateTimelineEvent(idx, {
                            title: nextLocalized(evt.title, e.target.value),
                          })
                        }
                        placeholder={fieldPlaceholder(evt.title, `Event title (${langTag})…`)}
                        className="sm:col-span-8 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => deleteTimelineEvent(idx)}
                        aria-label="Delete event"
                        className="sm:col-span-1 p-1 text-slate-400 hover:text-rose-500 justify-self-end"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        type="text"
                        value={evt.actor || ''}
                        onChange={(e) => updateTimelineEvent(idx, { actor: e.target.value })}
                        placeholder="Actor / Institution"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                      />
                      <input
                        type="text"
                        value={evt.place || ''}
                        onChange={(e) => updateTimelineEvent(idx, { place: e.target.value })}
                        placeholder="Place"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                      />
                      <input
                        type="number"
                        step="any"
                        value={evt.lat ?? ''}
                        onChange={(e) =>
                          updateTimelineEvent(idx, {
                            lat: e.target.value === '' ? undefined : Number(e.target.value),
                          })
                        }
                        placeholder="Lat"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                      />
                      <input
                        type="number"
                        step="any"
                        value={evt.lng ?? ''}
                        onChange={(e) =>
                          updateTimelineEvent(idx, {
                            lng: e.target.value === '' ? undefined : Number(e.target.value),
                          })
                        }
                        placeholder="Lng"
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeBeat ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400">
                  Editing Beat · {activeBeat.id}
                </p>
                <h3 className="text-lg font-semibold">{localize(activeBeat.title, activeEditLang)}</h3>
              </div>
              <button
                type="button"
                onClick={() => onPreviewInViewer?.(activeBeat.id)}
                className="px-3 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview in Stage
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="block">
                <span className="text-[10px] font-mono uppercase text-slate-500 inline-flex items-center gap-1.5">
                  <span>Beat Title</span>
                  <span className="px-1 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 text-[9px]">
                    {langTag}
                  </span>
                </span>
                <input
                  type="text"
                  value={fieldValue(activeBeat.title)}
                  placeholder={fieldPlaceholder(activeBeat.title, 'Beat title…')}
                  onChange={(e) =>
                    updateBeat({
                      title: nextLocalized(activeBeat.title, e.target.value),
                    })
                  }
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-mono uppercase text-slate-500">Viewer Adapter</span>
                <select
                  value={activeBeat.viewer || 'iiif'}
                  onChange={(e) => updateBeat({ viewer: e.target.value })}
                  className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                >
                  {VIEWER_TYPES.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs">
              <span className="text-[10px] font-mono uppercase text-slate-500">
                {activeBeat.viewer === 'image'
                  ? 'Image URL (.jpg / .png / .webp / .svg)'
                  : activeBeat.viewer === 'splat'
                  ? 'Gaussian Splat URL (.spz / .ply / .splat / .ksplat / .sog / .rad)'
                  : 'Resource URL (Manifest / GLB / Sketchfab / Splat / Chrono / PTM)'}
              </span>
              <input
                type="url"
                value={activeBeat.src || ''}
                onChange={(e) => updateBeat({ src: e.target.value })}
                placeholder={
                  activeBeat.viewer === 'splat'
                    ? 'https://example.org/models/artifact.spz'
                    : 'https://...'
                }
                className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
              />
            </label>

            {activeBeat.viewer === 'splat' && (
              <div className="rounded-lg border border-fuchsia-200 bg-fuchsia-50/50 p-3.5 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-fuchsia-200/80 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-fuchsia-900">
                    <Sparkles className="w-3.5 h-3.5 text-fuchsia-700" aria-hidden="true" />
                    Gaussian Splat 3D (@micropasts/splat-viewer)
                  </span>
                  <span className="text-[10px] font-mono text-fuchsia-700">
                    .spz · .ply · .splat · .ksplat · .sog · .rad
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Scale (mm per unit)
                    </span>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={activeBeat.viewState?.mmPerUnit ?? ''}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            mmPerUnit: e.target.value === '' ? undefined : Number(e.target.value),
                          },
                        })
                      }
                      placeholder="e.g. 1000 (enables scale bar)"
                      className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white font-mono text-xs"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Measure Unit
                    </span>
                    <select
                      value={activeBeat.viewState?.measureUnit || 'mm'}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            measureUnit: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full px-2 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    >
                      <option value="mm">Millimetres (mm)</option>
                      <option value="cm">Centimetres (cm)</option>
                      <option value="in">Inches (in)</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Format Badge
                    </span>
                    <input
                      type="text"
                      value={activeBeat.viewState?.badge || ''}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            badge: e.target.value,
                          },
                        })
                      }
                      placeholder="SPLAT / SPZ / PLY / RAD"
                      className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white font-mono text-xs"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(activeBeat.viewState?.paged)}
                    onChange={(e) =>
                      updateBeat({
                        viewState: {
                          ...(activeBeat.viewState || {}),
                          paged: e.target.checked,
                        },
                      })
                    }
                    className="accent-fuchsia-700"
                  />
                  <span>
                    Enable paged / streamed loading (recommended for large <code className="font-mono">.rad</code> splats)
                  </span>
                </label>
              </div>
            )}

            {activeBeat.viewer === 'image' && (
              <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3.5 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-sky-200/80 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-sky-900">
                    <ImageIcon className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    Image &amp; Overlaid Caption
                  </span>
                  <span className="text-[10px] font-mono text-sky-700">Full-bleed stage</span>
                </div>

                {activeBeat.src && (
                  <div className="relative h-40 rounded-md overflow-hidden border border-slate-300 bg-slate-950">
                    <img
                      src={activeBeat.src}
                      alt={localize(activeBeat.caption, activeEditLang) || localize(activeBeat.title, activeEditLang)}
                      className={`w-full h-full ${
                        activeBeat.viewState?.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    {(localize(activeBeat.viewState?.overlayTitle, activeEditLang) ||
                      localize(activeBeat.caption, activeEditLang) ||
                      localize(activeBeat.viewState?.overlayCredit, activeEditLang)) && (
                      <div
                        className={`absolute bottom-2 right-2 max-w-[75%] rounded-md px-2.5 py-1.5 text-[11px] shadow-lg ${
                          activeBeat.viewState?.captionTheme === 'light'
                            ? 'bg-white text-slate-900 border border-slate-300'
                            : 'bg-slate-950/88 text-white border border-white/20'
                        }`}
                      >
                        {localize(activeBeat.viewState?.overlayTitle, activeEditLang) && (
                          <div className="font-semibold truncate">
                            {localize(activeBeat.viewState.overlayTitle, activeEditLang)}
                          </div>
                        )}
                        {localize(activeBeat.caption, activeEditLang) && (
                          <div className="line-clamp-2 opacity-90">
                            {localize(activeBeat.caption, activeEditLang)}
                          </div>
                        )}
                        {localize(activeBeat.viewState?.overlayCredit, activeEditLang) && (
                          <div className="text-[10px] font-mono opacity-75 mt-0.5 truncate">
                            {localize(activeBeat.viewState.overlayCredit, activeEditLang)}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600 inline-flex items-center gap-1.5">
                      <span>Overlay Heading (optional)</span>
                      <span className="px-1 py-0.5 rounded bg-white border border-sky-200 text-sky-800 text-[9px]">
                        {langTag}
                      </span>
                    </span>
                    <input
                      type="text"
                      value={fieldValue(activeBeat.viewState?.overlayTitle)}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            overlayTitle: nextLocalized(
                              activeBeat.viewState?.overlayTitle,
                              e.target.value
                            ),
                          },
                        })
                      }
                      placeholder={fieldPlaceholder(
                        activeBeat.viewState?.overlayTitle,
                        'e.g. Temple Courtyard at Dawn'
                      )}
                      className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600 inline-flex items-center gap-1.5">
                      <span>Photo Credit / Attribution</span>
                      <span className="px-1 py-0.5 rounded bg-white border border-sky-200 text-sky-800 text-[9px]">
                        {langTag}
                      </span>
                    </span>
                    <input
                      type="text"
                      value={fieldValue(activeBeat.viewState?.overlayCredit)}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            overlayCredit: nextLocalized(
                              activeBeat.viewState?.overlayCredit,
                              e.target.value
                            ),
                          },
                        })
                      }
                      placeholder={fieldPlaceholder(
                        activeBeat.viewState?.overlayCredit,
                        'e.g. © Trustees of the British Museum'
                      )}
                      className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[10px] font-mono uppercase text-slate-600 inline-flex items-center gap-1.5">
                    <span>Overlaid Caption</span>
                    <span className="px-1 py-0.5 rounded bg-white border border-sky-200 text-sky-800 text-[9px]">
                      {langTag}
                    </span>
                  </span>
                  <textarea
                    rows={2}
                    value={fieldValue(activeBeat.caption)}
                    onChange={(e) =>
                      updateBeat({ caption: nextLocalized(activeBeat.caption, e.target.value) })
                    }
                    placeholder={fieldPlaceholder(
                      activeBeat.caption,
                      'Caption overlaid on top of the image…'
                    )}
                    className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white text-xs"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Caption Position
                    </span>
                    <select
                      value={activeBeat.viewState?.captionPosition || 'bottom-right'}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            captionPosition: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full px-2 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    >
                      <option value="bottom-right">Bottom Right</option>
                      <option value="bottom-left">Bottom Left</option>
                      <option value="bottom-center">Bottom Center</option>
                      <option value="top-left">Top Left</option>
                      <option value="center">Center</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Image Fit
                    </span>
                    <select
                      value={activeBeat.viewState?.imageFit || 'cover'}
                      onChange={(e) =>
                        updateBeat({
                          viewState: { ...(activeBeat.viewState || {}), imageFit: e.target.value },
                        })
                      }
                      className="mt-1 w-full px-2 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    >
                      <option value="cover">Cover (Full-Bleed)</option>
                      <option value="contain">Contain (Whole Image)</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[10px] font-mono uppercase text-slate-600">
                      Caption Style
                    </span>
                    <select
                      value={activeBeat.viewState?.captionTheme || 'dark'}
                      onChange={(e) =>
                        updateBeat({
                          viewState: {
                            ...(activeBeat.viewState || {}),
                            captionTheme: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full px-2 py-1.5 rounded border border-slate-200 bg-white text-xs"
                    >
                      <option value="dark">Dark Glass (High Contrast)</option>
                      <option value="light">Solid Light Card</option>
                    </select>
                  </label>
                </div>
              </div>
            )}

            {/* Date & Geolocation with Nominatim Geocode Picker */}
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <label className="block">
                  <span className="text-[10px] font-mono uppercase text-slate-500">Date</span>
                  <input
                    type="text"
                    value={activeBeat.date || ''}
                    onChange={(e) => updateBeat({ date: e.target.value })}
                    placeholder="e.g. 1799-07-15 or 196 BCE"
                    className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                  />
                </label>
                <div className="sm:col-span-3">
                  <span className="text-[10px] font-mono uppercase text-slate-500">
                    Place / Geocode Lookup (OpenStreetMap Nominatim)
                  </span>
                  <div className="mt-1 flex gap-1.5">
                    <input
                      type="text"
                      value={geoQuery || activeBeat.location?.place || ''}
                      onChange={(e) => {
                        setGeoQuery(e.target.value);
                        updateBeat({
                          location: { ...(activeBeat.location || {}), place: e.target.value },
                        });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleGeocode();
                        }
                      }}
                      placeholder="Search place (e.g. Rashid, Egypt or British Museum)…"
                      className="flex-1 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    />
                    <button
                      type="button"
                      onClick={handleGeocode}
                      disabled={geoLoading}
                      className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold flex items-center gap-1 shrink-0 disabled:opacity-50"
                    >
                      <Search className="w-3.5 h-3.5" />
                      {geoLoading ? 'Searching…' : 'Geocode'}
                    </button>
                  </div>
                </div>
              </div>

              {geoResults.length > 0 && (
                <ul className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 divide-y divide-slate-200 dark:divide-slate-800 max-h-36 overflow-y-auto">
                  {geoResults.map((item) => (
                    <li key={item.place_id}>
                      <button
                        type="button"
                        onClick={() => {
                          const lat = +Number(item.lat).toFixed(4);
                          const lng = +Number(item.lon).toFixed(4);
                          const shortPlace = item.display_name.split(',').slice(0, 2).join(', ');
                          setGeoQuery(shortPlace);
                          updateBeat({
                            location: { place: shortPlace, lat, lng },
                          });
                          setGeoResults([]);
                        }}
                        className="w-full px-2.5 py-1.5 text-left hover:bg-amber-500/15 flex items-center justify-between gap-2"
                      >
                        <span className="truncate flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                          {item.display_name}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 shrink-0">
                          {Number(item.lat).toFixed(3)}, {Number(item.lon).toFixed(3)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-[10px] font-mono uppercase text-slate-500">Latitude</span>
                  <input
                    type="number"
                    step="any"
                    value={activeBeat.location?.lat ?? ''}
                    onChange={(e) =>
                      updateBeat({
                        location: {
                          ...(activeBeat.location || {}),
                          lat: e.target.value === '' ? undefined : Number(e.target.value),
                        },
                      })
                    }
                    placeholder="31.4408"
                    className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-mono uppercase text-slate-500">Longitude</span>
                  <input
                    type="number"
                    step="any"
                    value={activeBeat.location?.lng ?? ''}
                    onChange={(e) =>
                      updateBeat({
                        location: {
                          ...(activeBeat.location || {}),
                          lng: e.target.value === '' ? undefined : Number(e.target.value),
                        },
                      })
                    }
                    placeholder="30.3822"
                    className="mt-1 w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                  />
                </label>
              </div>
            </div>

            {/* Markdown Narrative Editor with quick-insert buttons */}
            <div className="space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase text-slate-500 inline-flex items-center gap-1.5">
                  <span>Markdown Narrative (headings, quotes, lists, [[term|def]])</span>
                  <span className="px-1 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 text-[9px]">
                    {langTag}
                  </span>
                </span>
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  {[
                    { label: '+ Heading', snippet: '\n## Section Heading\n' },
                    { label: '+ Quote', snippet: '\n> Archival quotation…\n' },
                    { label: '+ Glossary', snippet: ' [[term|Concise definition here]]' },
                    { label: '+ Image', snippet: '\n![Caption](https://example.org/image.jpg)\n' },
                    { label: '+ Link', snippet: ' [Record](https://example.org)' },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => {
                        const nextNarr = `${fieldValue(activeBeat.narrative)}${btn.snippet}`;
                        updateBeat({
                          narrative: nextLocalized(activeBeat.narrative, nextNarr),
                        });
                      }}
                      className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={5}
                value={fieldValue(activeBeat.narrative)}
                placeholder={fieldPlaceholder(activeBeat.narrative, 'Write Markdown narrative…')}
                onChange={(e) =>
                  updateBeat({
                    narrative: nextLocalized(activeBeat.narrative, e.target.value),
                  })
                }
                className="w-full p-2.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
              />
            </div>

            {/* Curator Audio Cue (inline play button on beat card) */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-500">
                  Curator Audio Cue (inline audio note button)
                </span>
                {activeBeat.audioCue && (
                  <button
                    type="button"
                    onClick={() => updateBeat({ audioCue: null })}
                    className="text-[11px] text-rose-600 hover:underline"
                  >
                    Remove cue
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={fieldValue(activeBeat.audioCue?.label)}
                  onChange={(e) => {
                    const label = nextLocalized(activeBeat.audioCue?.label, e.target.value);
                    const src = activeBeat.audioCue?.src || '';
                    const transcript = activeBeat.audioCue?.transcript || '';
                    updateBeat({ audioCue: { label, src, transcript } });
                  }}
                  placeholder={fieldPlaceholder(
                    activeBeat.audioCue?.label,
                    `Audio label (${langTag})…`
                  )}
                  className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
                <input
                  type="url"
                  value={activeBeat.audioCue?.src || ''}
                  onChange={(e) => {
                    const src = e.target.value;
                    const label = activeBeat.audioCue?.label || '';
                    const transcript = activeBeat.audioCue?.transcript || '';
                    updateBeat({
                      audioCue: label || src || transcript ? { label, src, transcript } : null,
                    });
                  }}
                  placeholder="Audio URL (.mp3 / .ogg / .wav)…"
                  className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                />
              </div>
              <textarea
                rows={2}
                value={fieldValue(activeBeat.audioCue?.transcript)}
                onChange={(e) => {
                  const transcript = nextLocalized(activeBeat.audioCue?.transcript, e.target.value);
                  const label = activeBeat.audioCue?.label || '';
                  const src = activeBeat.audioCue?.src || '';
                  updateBeat({
                    audioCue: { label, src, transcript },
                  });
                }}
                placeholder={fieldPlaceholder(
                  activeBeat.audioCue?.transcript,
                  `Optional WCAG audio transcript (${langTag})…`
                )}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs"
              />
            </div>

            {/* Rich Media Attachments */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-500">
                  Rich Media Attachments (Image / Video / Audio)
                </span>
                <button
                  type="button"
                  onClick={addMedia}
                  className="text-[11px] font-medium text-amber-700 dark:text-amber-400 flex items-center gap-1 hover:underline"
                >
                  <Plus className="w-3 h-3" /> Add Media
                </button>
              </div>

              {(activeBeat.media || []).map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                >
                  <select
                    value={m.type || 'image'}
                    onChange={(e) => updateMedia(mIdx, { type: e.target.value })}
                    className="sm:col-span-2 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <option value="image">image</option>
                    <option value="video">video</option>
                    <option value="audio">audio</option>
                  </select>
                  <input
                    type="url"
                    value={m.src || ''}
                    onChange={(e) => updateMedia(mIdx, { src: e.target.value })}
                    placeholder="Media URL…"
                    className="sm:col-span-5 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                  />
                  <input
                    type="text"
                    value={fieldValue(m.caption)}
                    onChange={(e) =>
                      updateMedia(mIdx, { caption: nextLocalized(m.caption, e.target.value) })
                    }
                    placeholder={fieldPlaceholder(m.caption, `Caption (${langTag})…`)}
                    className="sm:col-span-4 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => removeMedia(mIdx)}
                    aria-label="Remove media"
                    className="sm:col-span-1 p-1 text-slate-400 hover:text-rose-500 justify-self-end"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Look Closer Curatorial Prompt */}
            <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-amber-800 font-semibold inline-flex items-center gap-1.5">
                  <span>Look Closer Prompt (Education / Reveal Answer)</span>
                  <span className="px-1 py-0.5 rounded bg-amber-50 border border-amber-300 text-amber-900 text-[9px]">
                    {langTag}
                  </span>
                </span>
                {activeBeat.prompt?.question && (
                  <button
                    type="button"
                    onClick={() => updateBeat({ prompt: null })}
                    className="text-[10px] text-rose-600 hover:underline"
                  >
                    Remove Prompt
                  </button>
                )}
              </div>
              <input
                type="text"
                value={fieldValue(activeBeat.prompt?.question)}
                onChange={(e) =>
                  updateBeat({
                    prompt: {
                      ...(activeBeat.prompt || {}),
                      question: nextLocalized(activeBeat.prompt?.question, e.target.value),
                    },
                  })
                }
                placeholder={fieldPlaceholder(
                  activeBeat.prompt?.question,
                  `Prompt question (${langTag})…`
                )}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50"
              />
              <textarea
                rows={2}
                value={fieldValue(activeBeat.prompt?.answer)}
                onChange={(e) =>
                  updateBeat({
                    prompt: {
                      ...(activeBeat.prompt || {}),
                      answer: nextLocalized(activeBeat.prompt?.answer, e.target.value),
                    },
                  })
                }
                placeholder={fieldPlaceholder(
                  activeBeat.prompt?.answer,
                  `Revealable curator answer (${langTag})…`
                )}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50"
              />
              <RegionBoxPicker
                beat={activeBeat}
                label="Draw Show-on-Stage Region Box (click & drag on canvas)"
                value={activeBeat.prompt?.focusViewState?.regionBox || null}
                onChange={(regionBox) =>
                  updateBeat({
                    prompt: {
                      ...(activeBeat.prompt || {}),
                      focusViewState: regionBox
                        ? {
                            regionBox,
                            canvasIndex:
                              activeBeat.prompt?.focusViewState?.canvasIndex ??
                              activeBeat.viewState?.canvasIndex ??
                              0,
                          }
                        : null,
                    },
                  })
                }
              />
            </div>
          </>
        ) : null}
      </section>

      {splitPreview && (
        <div className="hidden lg:flex lg:col-span-5 flex-col min-h-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
          <div className="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-mono flex items-center justify-between">
            <span>Live Exhibition Preview</span>
            <span className="text-teal-300">{localize(activeBeat?.title) || 'Overview'}</span>
          </div>
          <div className="flex-1 min-h-0">
            <StoryViewer
              storyData={story}
              layout={story.layout || 'split-left'}
              initialBeat={activeBeat?.id || ''}
              syncHash={false}
            />
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
