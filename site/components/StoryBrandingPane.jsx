import React from 'react';
import { Plus, Trash2, Image as ImageIcon, Headphones, Palette, Building2 } from 'lucide-react';
import { LAYOUT_MODES, getLangText, setLangText, localize } from '../../src/schema/storyManifest';

const THEME_SWATCHES = [
  { id: 'teal', label: 'Museum Teal', swatch: 'bg-teal-700' },
  { id: 'indigo', label: 'Archival Indigo', swatch: 'bg-indigo-800' },
  { id: 'amber', label: 'Terracotta Ochre', swatch: 'bg-amber-700' },
  { id: 'emerald', label: 'Botanical Bronze', swatch: 'bg-emerald-700' },
  { id: 'rose', label: 'Gallery Crimson', swatch: 'bg-rose-700' },
];

const FONT_OPTIONS = [
  { id: 'inter', label: 'Inter', note: 'Modern Museum Sans', family: "'Inter', sans-serif" },
  { id: 'editorial', label: 'Plus Jakarta Sans', note: 'Warm Exhibition', family: "'Plus Jakarta Sans', 'Avenir Next', sans-serif" },
  { id: 'humanist', label: 'Source Sans 3', note: 'Humanist Gallery', family: "'Source Sans 3', 'Gill Sans', sans-serif" },
  { id: 'geometric', label: 'DM Sans', note: 'Geometric Modern', family: "'DM Sans', 'Avenir', sans-serif" },
  { id: 'accessible', label: 'Atkinson Hyperlegible', note: 'High-Legibility WCAG', family: "'Atkinson Hyperlegible', 'Verdana', sans-serif" },
];

export function StoryBrandingPane({
  story,
  updateStory,
  editLang = 'en',
  languages = ['en'],
}) {
  const primaryLang = languages[0] || 'en';
  const isSecondary = editLang !== primaryLang;
  const langTag = editLang.toUpperCase();

  const titleVal = getLangText(story.title, editLang, primaryLang);
  const titleHint = isSecondary ? localize(story.title, primaryLang) : '';
  const subtitleVal = getLangText(story.subtitle, editLang, primaryLang);
  const subtitleHint = isSecondary ? localize(story.subtitle, primaryLang) : '';
  const badgeVal = getLangText(story.hero?.badge, editLang, primaryLang);
  const badgeHint = isSecondary ? localize(story.hero?.badge, primaryLang) : 'Digital Exhibition';
  const ctaVal = getLangText(story.hero?.ctaLabel, editLang, primaryLang);
  const ctaHint = isSecondary ? localize(story.hero?.ctaLabel, primaryLang) : 'Begin Exhibition';

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Core Identity */}
      <section className="space-y-3">
        <div className="border-b border-slate-200 pb-2">
          <h3 className="text-sm font-semibold text-slate-900">Exhibition Identity</h3>
          <p className="text-xs text-slate-500">
            Core metadata shown on the opening splash, toolbar, and academic citations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="block sm:col-span-2">
            <span className="text-[11px] font-medium text-slate-700 inline-flex items-center gap-1.5">
              <span>Exhibition Title</span>
              <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px]">
                {langTag}
              </span>
            </span>
            <input
              type="text"
              value={titleVal}
              placeholder={titleHint ? `${primaryLang.toUpperCase()}: ${titleHint}` : ''}
              onChange={(e) =>
                updateStory((d) => ({
                  ...d,
                  title: setLangText(d.title, editLang, e.target.value, languages),
                }))
              }
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-[11px] font-medium text-slate-700 inline-flex items-center gap-1.5">
              <span>Subtitle / Standfirst</span>
              <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px]">
                {langTag}
              </span>
            </span>
            <textarea
              rows={2}
              value={subtitleVal}
              placeholder={subtitleHint ? `${primaryLang.toUpperCase()}: ${subtitleHint}` : ''}
              onChange={(e) =>
                updateStory((d) => ({
                  ...d,
                  subtitle: setLangText(d.subtitle, editLang, e.target.value, languages),
                }))
              }
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-slate-700">Curator / Author</span>
            <input
              type="text"
              value={story.author || ''}
              onChange={(e) => updateStory((d) => ({ ...d, author: e.target.value }))}
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-slate-700">Institution</span>
            <input
              type="text"
              value={story.institution || ''}
              onChange={(e) => updateStory((d) => ({ ...d, institution: e.target.value }))}
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-slate-700">Default Layout</span>
            <select
              value={story.layout || 'folio'}
              onChange={(e) => updateStory((d) => ({ ...d, layout: e.target.value }))}
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            >
              {LAYOUT_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Colour Theme */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <Palette className="w-4 h-4 text-teal-700" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">Colour Theme</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {THEME_SWATCHES.map((t) => {
            const active = (story.accent || 'teal') === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => updateStory((d) => ({ ...d, accent: t.id }))}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${t.swatch} ring-1 ring-white/40`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography / Font Preset */}
      <section className="space-y-3">
        <div className="border-b border-slate-200 pb-2">
          <h3 className="text-sm font-semibold text-slate-900">Typography Preset</h3>
          <p className="text-xs text-slate-500">
            Select a museum-grade sans-serif or high-legibility exhibition typeface.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {FONT_OPTIONS.map((f) => {
            const active = (story.font || 'inter') === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => updateStory((d) => ({ ...d, font: f.id }))}
                style={{ fontFamily: f.family }}
                className={`text-left px-3 py-2 rounded-lg border transition-all ${
                  active
                    ? 'border-teal-700 bg-teal-50 text-teal-950 ring-1 ring-teal-700/20'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                }`}
              >
                <div className="text-sm font-semibold">{f.label}</div>
                <div className="text-[11px] text-slate-500">{f.note}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Opening Cover Splash */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-teal-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">Opening Cover Splash</h3>
          </div>
          {story.hero && (
            <button
              type="button"
              onClick={() => updateStory((d) => ({ ...d, hero: null }))}
              className="text-xs text-rose-600 hover:underline"
            >
              Disable Splash
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="block sm:col-span-2">
            <span className="text-[11px] font-medium text-slate-700">
              Splash Background Image URL
            </span>
            <input
              type="url"
              value={story.hero?.image || ''}
              onChange={(e) =>
                updateStory((d) => ({
                  ...d,
                  hero: { ...(d.hero || {}), image: e.target.value },
                }))
              }
              placeholder="https://… (high-resolution landscape photo or IIIF image)"
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          {story.hero?.image && (
            <div className="sm:col-span-2 space-y-2">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-900 relative h-32">
                <img
                  src={story.hero.image}
                  alt="Splash background preview"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-slate-950"
                  style={{
                    opacity:
                      (story.hero?.overlayOpacity !== undefined
                        ? Number(story.hero.overlayOpacity)
                        : 70) / 100,
                  }}
                />
                <div className="relative z-10 h-full flex items-center justify-center">
                  <span className="px-2.5 py-1 rounded bg-slate-950/60 text-white text-[11px] font-mono">
                    Splash Preview ({story.hero?.overlayOpacity ?? 70}% overlay)
                  </span>
                </div>
              </div>
              <label className="flex items-center justify-between gap-3 text-[11px] text-slate-700">
                <span className="font-medium shrink-0">Background Overlay Darkness</span>
                <input
                  type="range"
                  min={0}
                  max={95}
                  step={5}
                  value={story.hero?.overlayOpacity ?? 70}
                  onChange={(e) =>
                    updateStory((d) => ({
                      ...d,
                      hero: { ...(d.hero || {}), overlayOpacity: Number(e.target.value) },
                    }))
                  }
                  className="flex-1 accent-teal-700"
                />
                <span className="font-mono w-9 text-right">{story.hero?.overlayOpacity ?? 70}%</span>
              </label>
            </div>
          )}
          <label className="block">
            <span className="text-[11px] font-medium text-slate-700 inline-flex items-center gap-1.5">
              <span>Splash Eyebrow Badge</span>
              <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px]">
                {langTag}
              </span>
            </span>
            <input
              type="text"
              value={badgeVal}
              onChange={(e) =>
                updateStory((d) => ({
                  ...d,
                  hero: {
                    ...(d.hero || {}),
                    badge: setLangText(d.hero?.badge, editLang, e.target.value, languages),
                  },
                }))
              }
              placeholder={badgeHint}
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-slate-700 inline-flex items-center gap-1.5">
              <span>Start Button Label</span>
              <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px]">
                {langTag}
              </span>
            </span>
            <input
              type="text"
              value={ctaVal}
              onChange={(e) =>
                updateStory((d) => ({
                  ...d,
                  hero: {
                    ...(d.hero || {}),
                    ctaLabel: setLangText(d.hero?.ctaLabel, editLang, e.target.value, languages),
                  },
                }))
              }
              placeholder={ctaHint}
              className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </label>
        </div>
      </section>

      {/* Institutional Logos */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-teal-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">
              Institutional Logos ({story.logos?.length || 0})
            </h3>
          </div>
          <button
            type="button"
            onClick={() =>
              updateStory((d) => ({
                ...d,
                logos: [...(d.logos || []), { url: '', alt: '', href: '' }],
              }))
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add Logo
          </button>
        </div>
        <p className="text-xs text-slate-600">
          Displayed on the Opening Cover Splash and toolbar.{' '}
          <span className="font-semibold text-amber-800">
            Note: Logos render on the splash at their natural image dimensions — please link appropriately sized images (e.g., 48–96px tall PNG or SVG).
          </span>
        </p>

        {(story.logos || []).map((logo, lIdx) => (
          <div
            key={lIdx}
            className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex flex-col sm:flex-row gap-3 items-start"
          >
            <div className="w-20 h-14 rounded border border-slate-200 bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
              {logo.url ? (
                <img
                  src={logo.url}
                  alt={logo.alt || 'Logo preview'}
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-[10px] font-mono text-slate-400">Preview</span>
              )}
            </div>
            <div className="flex-1 w-full space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={logo.url || ''}
                  onChange={(e) =>
                    updateStory((d) => {
                      d.logos[lIdx] = { ...d.logos[lIdx], url: e.target.value };
                      return d;
                    })
                  }
                  placeholder="Logo image URL (.png, .svg, .webp)…"
                  className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateStory((d) => {
                      d.logos.splice(lIdx, 1);
                      return d;
                    })
                  }
                  aria-label="Remove logo"
                  className="p-1.5 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={logo.alt || ''}
                  onChange={(e) =>
                    updateStory((d) => {
                      d.logos[lIdx] = { ...d.logos[lIdx], alt: e.target.value };
                      return d;
                    })
                  }
                  placeholder="Institution name (alt text)"
                  className="px-2.5 py-1.5 rounded border border-slate-300 bg-white"
                />
                <input
                  type="url"
                  value={logo.href || ''}
                  onChange={(e) =>
                    updateStory((d) => {
                      d.logos[lIdx] = { ...d.logos[lIdx], href: e.target.value };
                      return d;
                    })
                  }
                  placeholder="Optional website link…"
                  className="px-2.5 py-1.5 rounded border border-slate-300 bg-white font-mono"
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Exhibition Audio Guide */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4 text-teal-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">Exhibition Audio Guide Track</h3>
          </div>
          {story.audioGuide?.src && (
            <button
              type="button"
              onClick={() => updateStory((d) => ({ ...d, audioGuide: null }))}
              className="text-xs text-rose-600 hover:underline"
            >
              Remove
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input
            type="text"
            value={story.audioGuide?.label || story.audioGuide?.title || ''}
            onChange={(e) =>
              updateStory((d) => ({
                ...d,
                audioGuide: { ...(d.audioGuide || {}), label: e.target.value },
              }))
            }
            placeholder="Track label (e.g., Curator Audio Tour 04:15)"
            className="px-3 py-2 rounded-md border border-slate-300 bg-white"
          />
          <input
            type="url"
            value={story.audioGuide?.src || ''}
            onChange={(e) =>
              updateStory((d) => ({
                ...d,
                audioGuide: { ...(d.audioGuide || {}), src: e.target.value },
              }))
            }
            placeholder="Audio track URL (.mp3, .ogg, .wav)…"
            className="px-3 py-2 rounded-md border border-slate-300 bg-white font-mono"
          />
        </div>
      </section>
    </div>
  );
}
