import React, { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { SiteNav } from './components/SiteNav';

const SECTIONS = [
  { id: 'overview', label: 'Overview & Architecture' },
  { id: 'installation', label: 'Installation' },
  { id: 'quick-start', label: 'Quick Start' },
  { id: 'manifest-schema', label: 'Story Manifest Schema' },
  { id: 'iiif-annotations', label: 'IIIF Annotations & Prompts' },
  { id: 'adapters', label: 'Viewer Adapters' },
  { id: 'theming', label: 'Institutional Theming' },
  { id: 'api-reference', label: 'API & Events Reference' },
  { id: 'layouts-a11y', label: 'Layouts & Accessibility' },
  { id: 'story-builder', label: 'Story Builder & Export' },
  { id: 'development', label: 'Local Development' },
];

function CodeBlock({ title, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-950 text-slate-100 overflow-hidden my-3">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800 bg-slate-900 text-[11px] font-mono text-slate-400">
        <span>{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto text-teal-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteNav active="docs" />

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Sticky Left Sidebar TOC (iiif-viewer documentation style) */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-20 rounded-xl border border-slate-200 bg-white p-4 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-teal-800">
                Documentation
              </span>
              <span className="text-[10px] font-mono text-slate-500">v0.1.0</span>
            </div>
            <nav aria-label="Documentation sections" className="space-y-1 text-xs">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-teal-50 hover:text-teal-900 font-medium transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-slate-200">
              <a
                href="./demo.html"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Launch Full-Screen Demo</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Main Documentation Content */}
        <main className="lg:col-span-9 space-y-10 min-w-0">
          {/* Overview */}
          <section id="overview" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-mono font-semibold">
              Reference Guide
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              MicroPasts Story Viewer Documentation
            </h1>
            <p className="text-sm text-slate-700 leading-relaxed">
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">@micropasts/story-viewer</code> is a
              zero-backend, Open Shadow DOM web component (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">&lt;micropasts-story-viewer&gt;</code>)
              and React 18+ library for museum scrollytelling and multi-modal digital exhibitions. A single portable{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">story.json</code> manifest coordinates
              IIIF deep-zoom canvases, 3D models (`.glb`/`.gltf` and Sketchfab), Linked Art semantic graphs, custody timelines,
              before/after sliders, and editorial essays.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="font-semibold text-teal-900">Shadow DOM Isolated</div>
                <p className="text-slate-600 mt-1">Compiled Tailwind CSS injected via <code className="font-mono">adoptedStyleSheets</code>—zero host CSS collisions.</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="font-semibold text-indigo-900">Adapter Registry</div>
                <p className="text-slate-600 mt-1">9 built-in adapters plus <code className="font-mono">registerAdapter()</code> for custom museum viewers.</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="font-semibold text-amber-900">Guided &amp; Freeform</div>
                <p className="text-slate-600 mt-1">Scroll-synced editorial beats that unlock seamlessly on stage interaction.</p>
              </div>
            </div>
          </section>

          {/* Installation */}
          <section id="installation" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Installation
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Install the core package along with any optional companion viewer packages your exhibitions use. Uninstalled optional peers render an accessible fallback card automatically.
            </p>
            <CodeBlock
              title="npm"
              code={`npm install @micropasts/story-viewer

# Optional companion viewer peers (install only what your story uses)
npm install @micropasts/iiif-viewer @micropasts/glb-model-viewer \\
  @micropasts/splat-viewer @micropasts/linked-art-viewer \\
  @micropasts/provenance-timeline @micropasts/chrono-manifest`}
            />
          </section>

          {/* Quick Start */}
          <section id="quick-start" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Quick Start
            </h2>

            <h3 className="text-sm font-semibold text-slate-900">1. Shadow DOM Web Component (HTML)</h3>
            <CodeBlock
              title="index.html"
              code={`<script type="module">
  import '@micropasts/story-viewer';
</script>

<micropasts-story-viewer
  src="/stories/egyptian-sculpture.json"
  theme="light"
  layout="folio"
  mode="guided"
  style="display: block; height: 720px;"
></micropasts-story-viewer>`}
            />

            <h3 className="text-sm font-semibold text-slate-900 pt-2">2. React JSX Component</h3>
            <CodeBlock
              title="ExhibitionPage.jsx"
              code={`import { StoryViewer, DEMO_STORY } from '@micropasts/story-viewer';

export function ExhibitionPage() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <StoryViewer
        storyData={DEMO_STORY}
        theme="light"
        layout="folio"
        mode="guided"
        onBeatChange={({ beat, index, total }) =>
          console.log(\`Beat \${index + 1}/\${total}: \${beat.id}\`)
        }
      />
    </div>
  );
}`}
            />

            <h3 className="text-sm font-semibold text-slate-900 pt-2">3. Registering Optional Package Loaders</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              In Vite or Webpack apps, register dynamic import loaders once at startup so optional viewers like <code className="font-mono">@micropasts/iiif-viewer</code> resolve cleanly in production bundles:
            </p>
            <CodeBlock
              title="main.jsx"
              code={`import { registerPackageLoader } from '@micropasts/story-viewer';
import '@micropasts/iiif-viewer/style.css';
import '@micropasts/glb-model-viewer/web-component';

registerPackageLoader('@micropasts/iiif-viewer', () => import('@micropasts/iiif-viewer'));`}
            />
          </section>

          {/* Manifest Schema */}
          <section id="manifest-schema" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Story Manifest (<code className="font-mono text-base">story.json</code>) Schema
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Every story manifest is validated and normalized by <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">validateStoryManifest()</code> and{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">normalizeStoryManifest()</code>. Titles, subtitles, narratives, and prompts accept either plain strings or localized ISO maps (<code className="font-mono text-xs">{`{ en: '...', fr: '...' }`}</code>).
            </p>
            <CodeBlock
              title="story.json"
              code={`{
  "id": "bm-egyptian-sculpture",
  "languages": ["en", "fr"],
  "title": { "en": "Kingship, Ritual & Stone", "fr": "Royauté, rituel et pierre" },
  "author": "Department of Egypt and Sudan",
  "institution": "The British Museum",
  "layout": "folio",
  "accent": "teal",
  "font": "inter",
  "hero": { "badge": "Digital Exhibition", "ctaLabel": "Begin Exhibition" },
  "timeline": {
    "title": "Custody Chronology",
    "events": [
      { "id": "evt-196bce", "date": "196 BCE", "year": -196, "lat": 29.8447, "lng": 31.2508, "title": "Memphis Decree Inscribed", "place": "Memphis, Egypt" }
    ]
  },
  "chapters": [
    {
      "id": "ch-1",
      "title": "I. The Rosetta Stone (EA24)",
      "beats": [
        {
          "id": "beat-ea24",
          "title": "Hieroglyphic & Demotic Registers",
          "viewer": "iiif",
          "src": "https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json",
          "narrative": "Carved in 196 BCE on [[granodiorite|A hard igneous rock quarried at Aswan.]].",
          "viewState": { "canvasIndex": 0, "regionBox": [0.1, 0.06, 0.8, 0.5] },
          "prompt": {
            "question": "Why is the upper hieroglyphic register shorter?",
            "answer": "The curved top of the stela broke away in antiquity.",
            "focusViewState": { "canvasIndex": 0, "regionBox": [0.18, 0.08, 0.64, 0.24] }
          },
          "timelineEventId": "evt-196bce"
        }
      ]
    }
  ]
}`}
            />
          </section>

          {/* IIIF Annotations & Prompts */}
          <section id="iiif-annotations" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              IIIF Annotations, Region Zoom &amp; Look Closer Prompts
            </h2>
            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-2 leading-relaxed">
              <li>
                <strong>Hidden until activated:</strong> Manifest annotation boxes are hidden by default on the IIIF canvas so the object remains unobstructed.
              </li>
              <li>
                <strong>Automatic extraction:</strong> IIIF Presentation v2 (<code className="font-mono text-xs">otherContent</code>) and v3 (<code className="font-mono text-xs">annotations</code>, including <code className="font-mono text-xs">SpecificResource</code>, <code className="font-mono text-xs">FragmentSelector</code>, percentage coordinates, polygons, and external annotation pages) are listed as clickable pills in the overlay panel.
              </li>
              <li>
                <strong>Smooth zoom &amp; full text display:</strong> Clicking an annotation pill zooms directly to that region, highlights only the active box, and shows the full annotation text both inside the narrative card and in a bottom-right stage caption card.
              </li>
              <li>
                <strong>Look Closer prompts:</strong> Draw a normalized <code className="font-mono text-xs">focusViewState.regionBox</code> in the Story Builder’s <code className="font-mono text-xs">RegionBoxPicker</code> so clicking <strong>Show on Stage</strong> zooms and highlights the exact region on the IIIF canvas.
              </li>
            </ul>
          </section>

          {/* Adapters */}
          <section id="adapters" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Viewer Adapters &amp; Custom Registration
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-mono uppercase">
                    <th className="py-2 pr-3">Adapter</th>
                    <th className="py-2 pr-3">Engine / Package</th>
                    <th className="py-2">Capabilities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-teal-800">iiif</td><td className="py-2 pr-3 font-mono">@micropasts/iiif-viewer</td><td className="py-2">Deep zoom, regionBox focus, manifest annotations, Look Closer highlights</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-emerald-800">glb</td><td className="py-2 pr-3 font-mono">@micropasts/glb-model-viewer / Sketchfab</td><td className="py-2">3D .glb/.gltf meshes with camera presets + native Sketchfab URL embeds</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-fuchsia-800">splat</td><td className="py-2 pr-3 font-mono">@micropasts/splat-viewer</td><td className="py-2">3D Gaussian Splats (.spz, .ply, .splat, .ksplat, .sog, streamed .rad) with physical scale bar</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-sky-800">image</td><td className="py-2 pr-3 font-mono">Built-in</td><td className="py-2">Full-bleed photography with positioned high-contrast overlaid caption &amp; credits</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-indigo-800">linked-art</td><td className="py-2 pr-3 font-mono">@micropasts/linked-art-viewer</td><td className="py-2">CIDOC-CRM Linked Art JSON-LD semantic entity graph</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-sky-800">provenance</td><td className="py-2 pr-3 font-mono">@micropasts/provenance-timeline</td><td className="py-2">Custody &amp; ownership history timeline</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-cyan-800">chrono</td><td className="py-2 pr-3 font-mono">@micropasts/chrono-manifest</td><td className="py-2">Whole-story geographic and chronological map</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-amber-800">compare</td><td className="py-2 pr-3 font-mono">Built-in</td><td className="py-2">Accessible before/after image comparison curtain slider</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-rose-800">narrative</td><td className="py-2 pr-3 font-mono">Built-in</td><td className="py-2">Full-bleed editorial essay plate with cover image &amp; Markdown</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-violet-800">dicom</td><td className="py-2 pr-3 font-mono">@micropasts/dicom-viewer</td><td className="py-2">Optional lazy radiographic / CT slice viewer</td></tr>
                  <tr><td className="py-2 pr-3 font-mono font-semibold text-orange-800">rti</td><td className="py-2 pr-3 font-mono">@micropasts/rti-viewer</td><td className="py-2">Optional lazy Reflectance Transformation Imaging relighting</td></tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="Registering a custom adapter"
              code={`import { registerAdapter } from '@micropasts/story-viewer';

registerAdapter('custom-map', {
  label: 'Findspot Map',
  render({ beat, viewState, onInteraction }) {
    return <MyMap src={beat.src} center={viewState.center} onPan={onInteraction} />;
  },
});`}
            />
          </section>

          {/* Institutional Theming */}
          <section id="theming" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Institutional Theming (<code className="font-mono text-base">--sv-*</code> Tokens &amp; <code className="font-mono text-base">::part()</code>)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Match institutional colours, typography, and radii safely without injecting raw CSS into the Shadow DOM.
              CSS custom properties inherit naturally across the ShadowRoot boundary, or can be set via{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">story.json</code>{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">themeVars</code>, the React{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">themeVars</code> prop, or{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">viewer.setThemeVars()</code>.
            </p>
            <CodeBlock
              title="Host CSS (pierces Shadow DOM)"
              code={`micropasts-story-viewer {
  --sv-accent: #7c2d12;
  --sv-accent-hover: #9a3412;
  --sv-accent-soft: #fff7ed;
  --sv-accent-ink: #7c2d12;
  --sv-bg: #faf8f5;
  --sv-surface: #ffffff;
  --sv-font-heading: 'Georgia', serif;
  --sv-radius: 0.25rem;
}

micropasts-story-viewer::part(card active) {
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.14);
}`}
            />
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Available Shadow Parts:</strong>{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">root</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">hero</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">toolbar</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">rail</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">card</code> /{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">card active</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">stage</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">timeline</code>, and{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">audio-guide</code>.
            </p>
          </section>

          {/* API & Events */}
          <section id="api-reference" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Web Component Attributes &amp; Custom Events
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-mono uppercase">
                    <th className="py-2 pr-3">Attribute</th>
                    <th className="py-2 pr-3">Property</th>
                    <th className="py-2 pr-3">Values</th>
                    <th className="py-2">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr><td className="py-2 pr-3 font-mono">src</td><td className="py-2 pr-3 font-mono">src</td><td className="py-2 pr-3 font-mono">URL</td><td className="py-2">Remote or local story.json manifest URL</td></tr>
                  <tr><td className="py-2 pr-3 font-mono">—</td><td className="py-2 pr-3 font-mono">storyData</td><td className="py-2 pr-3 font-mono">object | string</td><td className="py-2">Inline manifest object or JSON string</td></tr>
                  <tr><td className="py-2 pr-3 font-mono">layout</td><td className="py-2 pr-3 font-mono">layout</td><td className="py-2 pr-3 font-mono">folio | split-left | split-right | overlay | minimal</td><td className="py-2">Stage and narrative rail layout</td></tr>
                  <tr><td className="py-2 pr-3 font-mono">mode</td><td className="py-2 pr-3 font-mono">mode</td><td className="py-2 pr-3 font-mono">guided | freeform</td><td className="py-2">Editorial tour or freeform exploration</td></tr>
                  <tr><td className="py-2 pr-3 font-mono">initial-beat</td><td className="py-2 pr-3 font-mono">initialBeat</td><td className="py-2 pr-3 font-mono">string | number</td><td className="py-2">Initial beat ID or index (syncs #beat=...)</td></tr>
                  <tr><td className="py-2 pr-3 font-mono">enable-authoring</td><td className="py-2 pr-3 font-mono">enableAuthoring</td><td className="py-2 pr-3 font-mono">boolean</td><td className="py-2">Shows Curator View-State Capture drawer</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600 pt-2">
              <strong>Composed CustomEvents:</strong>{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">story-loaded</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">beat-change</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">mode-change</code>,{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">viewstate-captured</code>, and{' '}
              <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">story-error</code>.
            </p>
          </section>

          {/* Layouts & Accessibility */}
          <section id="layouts-a11y" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Keyboard Shortcuts &amp; Accessibility
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                ['ArrowDown / J', 'Advance to next beat'],
                ['ArrowUp / K', 'Return to previous beat'],
                ['Space', 'Play / pause guided tour autoplay'],
                ['M', 'Toggle Table of Contents dialog'],
                ['E', 'Toggle Guided / Freeform mode'],
                ['R', 'Return to active beat viewState'],
                ['P', 'Toggle Presentation / Kiosk mode'],
                ['Escape', 'Close dialogs or exit Presentation mode'],
              ].map(([key, desc]) => (
                <div key={key} className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                  <kbd className="px-2 py-0.5 rounded bg-white border border-slate-300 font-mono font-semibold text-slate-800">{key}</kbd>
                  <span className="text-slate-600">{desc}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Includes ARIA live beat announcements, reading settings (100%/115%/130% text scale, relaxed line spacing, high contrast), Atkinson Hyperlegible typography preset, WCAG audio transcripts, and APA/Chicago/BibTeX citations.
            </p>
          </section>

          {/* Story Builder */}
          <section id="story-builder" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Story Builder &amp; Multi-Step Templates
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Open <a href="./demo.html?tab=builder&builder=true" className="text-teal-800 font-semibold underline">Story Builder</a> to compose exhibitions without writing JSON by hand. Pick from four multi-chapter starter templates (<strong>Multi-Modal Object Study</strong>, <strong>Findspot &amp; Custody Journey</strong>, <strong>Conservation &amp; Imaging Dossier</strong>, and <strong>Classroom Inquiry Trail</strong>), draw IIIF prompt regions visually, geocode locations with Nominatim, preview side-by-side in Live Split mode, and export either <code className="font-mono text-xs">story.json</code> or a standalone <code className="font-mono text-xs">.html</code> exhibition.
            </p>
          </section>

          {/* Development */}
          <section id="development" className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3 shadow-2xs scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Local Development &amp; Build Scripts
            </h2>
            <CodeBlock
              title="Terminal"
              code={`npm install          # Install dependencies
npm test             # Run Vitest unit test suite
npm run dev          # Launch local multi-page dev server (index, demo, docs)
npm run build        # Build ES & UMD library bundles into dist/
npm run build:docs   # Build multi-page GitHub Pages site into docs/`}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
