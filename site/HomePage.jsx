import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  Compass,
  Copy,
  Crosshair,
  Globe,
  HelpCircle,
  Layers,
  Map as MapIcon,
  Play,
  Sliders,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SiteNav } from './components/SiteNav';

const QUICK_SNIPPET = `<script type="module">
  import '@micropasts/story-viewer';
</script>

<micropasts-story-viewer
  src="/stories/egyptian-sculpture.json"
  theme="light"
  layout="folio"
  mode="guided"
  style="display: block; height: 720px;"
></micropasts-story-viewer>`;

const ADAPTERS = [
  { key: 'iiif', label: 'IIIF Deep Zoom', badge: 'bg-teal-50 text-teal-800 border-teal-200', desc: 'Presentation v2/v3 canvases, hidden-until-activated annotations, and smooth region zooming.' },
  { key: 'glb', label: '3D Models & Sketchfab', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200', desc: 'Three.js .glb/.gltf meshes with saved camera orbits plus native Sketchfab 3D embeds.' },
  { key: 'splat', label: 'Gaussian Splat 3D', badge: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200', desc: '3D Gaussian Splats (.spz, .ply, .splat, .ksplat, .sog, streamed .rad) via @micropasts/splat-viewer.' },
  { key: 'image', label: 'Image & Caption Overlay', badge: 'bg-sky-50 text-sky-800 border-sky-200', desc: 'Full-bleed photography with positioned, high-contrast overlaid captions and credits.' },
  { key: 'linked-art', label: 'Linked Art Graph', badge: 'bg-indigo-50 text-indigo-800 border-indigo-200', desc: 'Interactive CIDOC-CRM JSON-LD entity graphs for provenance, materials, and actors.' },
  { key: 'provenance', label: 'Provenance Timeline', badge: 'bg-sky-50 text-sky-800 border-sky-200', desc: 'Chronological custody chains synchronized with the bottom exhibition timeline strip.' },
  { key: 'chrono', label: 'ChronoMap View', badge: 'bg-cyan-50 text-cyan-800 border-cyan-200', desc: 'Whole-story spatiotemporal map plotting dated and geolocated beats across regions.' },
  { key: 'compare', label: 'Before / After Curtain', badge: 'bg-amber-50 text-amber-800 border-amber-200', desc: 'Keyboard-accessible split slider for conservation cleaning, UV, or raking comparisons.' },
  { key: 'narrative', label: 'Editorial Essay Plate', badge: 'bg-rose-50 text-rose-800 border-rose-200', desc: 'Full-bleed long-form Markdown plates with cover imagery, blockquotes, and media.' },
  { key: 'dicom', label: 'DICOM Radiography', badge: 'bg-violet-50 text-violet-800 border-violet-200', desc: 'Optional lazy peer adapter for CT slices and radiographic conservation imaging.' },
  { key: 'rti', label: 'RTI Surface Relighting', badge: 'bg-orange-50 text-orange-800 border-orange-200', desc: 'Optional lazy peer adapter for interactive virtual raking-light epigraphic study.' },
];

const FEATURES = [
  {
    icon: Layers,
    title: 'Open Shadow DOM & 5 Layouts',
    body: 'Compiled Tailwind styles are scoped inside the ShadowRoot via adoptedStyleSheets. Switch seamlessly between folio, split-left, split-right, overlay, and minimal layouts.',
  },
  {
    icon: Crosshair,
    title: 'IIIF Annotations & Region Zoom',
    body: 'Annotation boxes stay hidden until activated. Clicking an annotation pill or Look Closer prompt zooms directly to the region and reveals full annotation text.',
  },
  {
    icon: HelpCircle,
    title: 'Education Prompts & Glossary',
    body: 'Embed Look Closer inquiry cards with revealable answers and custom drawn region boxes, plus inline [[term|definition]] glossary tooltips.',
  },
  {
    icon: MapIcon,
    title: 'ChronoMap & Custody Spines',
    body: 'Link beats to dated, geolocated timeline events so visitors can toggle between linear scrollytelling and a whole-story geographic timeline.',
  },
  {
    icon: Globe,
    title: 'Multilingual & WCAG Accessible',
    body: 'Localized title/narrative maps, reading settings (text scale, relaxed spacing, high contrast), Atkinson Hyperlegible font, audio transcripts, and APA/Chicago/BibTeX citations.',
  },
  {
    icon: Wrench,
    title: 'Zero-Backend Story Builder',
    body: 'Author exhibitions visually with 4 multi-step templates, an interactive IIIF RegionBoxPicker, Nominatim geocoding, live split preview, and standalone HTML export.',
  },
];

export function HomePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteNav active="home" />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-semibold">
                Open Shadow DOM Web Component
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 font-semibold">
                React 18+ Library
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
                Zero Backend
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12]">
              Museum Scrollytelling &amp;{' '}
              <span className="text-teal-700">Multi-Modal Narrative</span> Orchestrator
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Weave deep-zoom IIIF manuscripts, 3D sculptures, Linked Art semantic records,
              custody timelines, and editorial scholarship into portable, accessible digital
              exhibitions driven by a single <code className="font-mono text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">story.json</code> manifest.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="./demo.html"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Launch Full-Screen Demo</span>
              </a>
              <a
                href="./docs.html"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-teal-700" aria-hidden="true" />
                <span>Read Documentation</span>
              </a>
              <a
                href="./demo.html?tab=builder&builder=true"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-900 text-sm font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4 text-indigo-700" aria-hidden="true" />
                <span>Story Builder</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/90 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-slate-400">index.html</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-teal-200">
                <code>{QUICK_SNIPPET}</code>
              </pre>
              <div className="px-4 py-2.5 border-t border-slate-800 bg-slate-900/70 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>npm install @micropasts/story-viewer</span>
                <a href="./docs.html#quick-start" className="text-teal-400 hover:underline">
                  All examples →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Demo Exhibition Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 text-white p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-[11px] font-mono uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Featured Live Exhibition
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Kingship, Ritual &amp; Stone: Ancient Egypt in the British Museum
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Step through 5 chapters and 11 interactive plates spanning 2,250 years of Room 4—featuring
              7 interactive 3D monuments (Ptahshepses, Left Prudhoe Lion, Statue of Roy, Ram of Amun,
              Offering Table of Nesptah, Sarcophagus of Hapmen, and the Rosetta Stone), deep-zoom IIIF
              epigraphy with hidden-until-activated annotations, and a 16-event custody spine.
            </p>
          </div>
          <a
            href="./demo.html"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm shrink-0 shadow-md transition-colors"
          >
            <span>Open Full-Screen Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Viewer Adapters Grid (Linked Art Toolkit semantic badge aesthetic) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 w-full space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-teal-700 font-semibold">
              Adapter Registry
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
              Eleven Built-In Viewer Adapters
            </h2>
          </div>
          <a
            href="./docs.html#adapters"
            className="text-xs font-semibold text-teal-800 hover:text-teal-950 inline-flex items-center gap-1"
          >
            <span>Custom adapter API</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADAPTERS.map((ad) => (
            <div
              key={ad.key}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-2xs hover:border-teal-300 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">{ad.label}</h3>
                <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold uppercase ${ad.badge}`}>
                  {ad.key}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{ad.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-indigo-700 font-semibold">
              Exhibition Capabilities
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
              Built for Curators, Educators &amp; Digital Humanities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{f.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-slate-50 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold text-slate-700">@micropasts/story-viewer</span>
            <span>·</span>
            <span>MIT License</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="./demo.html" className="hover:text-teal-800">Full-Screen Demo</a>
            <a href="./docs.html" className="hover:text-teal-800">Documentation</a>
            <a href="./demo.html?tab=builder&builder=true" className="hover:text-teal-800">Story Builder</a>
            <a
              href="https://github.com/micropasts/story-viewer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-800"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
