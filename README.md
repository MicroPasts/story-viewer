# Story Viewer (`@micropasts/story-viewer`)

[![CI](https://github.com/micropasts/story-viewer/actions/workflows/ci.yml/badge.svg)](https://github.com/micropasts/story-viewer/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](./LICENSE) [![Shadow DOM](https://img.shields.io/badge/Web%20Component-Shadow%20DOM-0f766e.svg)](#quick-start) [![React](https://img.shields.io/badge/React-18%2B-4f46e5.svg)](#react-jsx-component)

A modular, zero-backend, open-source **museum scrollytelling and narrative orchestrator** web component (`<micropasts-story-viewer>`) and React library. Designed for museums, archives, libraries, and digital heritage exhibitions to weave deep-zoom **IIIF** manuscripts, **3D** models (`.glb`/`.gltf` and Sketchfab), **Linked Art** semantic graphs, **Provenance** timelines, **ChronoMap** geographic views, **Before/After** comparisons, **DICOM**, **RTI**, and rich editorial essays into a single guided and freeform experience.

* **Site Index:** https://micropasts.github.io/story-viewer/
* **Full-Screen Demo:** https://micropasts.github.io/story-viewer/demo.html
* **Documentation:** https://micropasts.github.io/story-viewer/docs.html
* **Repository:** https://github.com/micropasts/story-viewer

---

## Table of Contents

- [Features](#features)
  - [Layouts & Reading Experience](#layouts--reading-experience)
  - [IIIF Deep Zoom, Annotations & Region Prompts](#iiif-deep-zoom-annotations--region-prompts)
  - [3D Sculpture, Linked Art & Provenance](#3d-sculpture-linked-art--provenance)
  - [Story Builder & Multi-Step Templates](#story-builder--multi-step-templates)
- [Architecture](#architecture)
- [Installation](#installation)
  - [Optional Viewer Peer Dependencies](#optional-viewer-peer-dependencies)
- [Quick Start](#quick-start)
  - [Shadow DOM Web Component (HTML)](#shadow-dom-web-component-html)
  - [React JSX Component](#react-jsx-component)
  - [Programmatic / Inline Manifest](#programmatic--inline-manifest)
- [Story Manifest (`story.json`) Reference](#story-manifest-storyjson-reference)
  - [Top-Level Fields](#top-level-fields)
  - [Chapter & Beat Fields](#chapter--beat-fields)
  - [Canonical `viewState` Shape](#canonical-viewstate-shape)
  - [Multilingual Localization](#multilingual-localization)
  - [Inline Markdown & Glossary Tooltips](#inline-markdown--glossary-tooltips)
- [Viewer Adapters](#viewer-adapters)
  - [Built-In Adapters](#built-in-adapters)
  - [Registering Custom Adapters & Package Loaders](#registering-custom-adapters--package-loaders)
- [Institutional Theming & Branding (`--sv-*` Tokens & `::part()`)](#institutional-theming--branding---sv--tokens--part)
  - [Why Design Tokens Instead of Arbitrary CSS Injection](#why-design-tokens-instead-of-arbitrary-css-injection)
  - [Supported `--sv-*` Design Tokens](#supported---sv--design-tokens)
  - [Option 1: Host Page CSS (Pierces Shadow DOM)](#option-1-host-page-css-pierces-shadow-dom)
  - [Option 2: Declarative `themeVars` in `story.json`](#option-2-declarative-themevars-in-storyjson)
  - [Option 3: Programmatic `setThemeVars()` & React `themeVars` Prop](#option-3-programmatic-setthemevars--react-themevars-prop)
  - [Stable `::part(...)` Styling Hooks](#stable-part-styling-hooks)
  - [Mapping Bootstrap / Institutional CMS Variables](#mapping-bootstrap--institutional-cms-variables)
- [API Reference](#api-reference)
  - [Web Component Attributes & Properties](#web-component-attributes--properties)
  - [React `<StoryViewer>` Props](#react-storyviewer-props)
  - [Custom DOM Events](#custom-dom-events)
  - [Exported Hooks & Schema Helpers](#exported-hooks--schema-helpers)
- [Keyboard Shortcuts & Accessibility](#keyboard-shortcuts--accessibility)
- [Curator View-State Capture & Story Builder](#curator-view-state-capture--story-builder)
- [Local Development, Testing & GitHub Pages Build](#local-development-testing--github-pages-build)
- [AI-Assisted Development Disclosure](#ai-assisted-development-disclosure)
- [License](#license)

---

## Features

* **Open Shadow DOM Encapsulation:** Compiled Tailwind CSS is injected directly into the ShadowRoot via `adoptedStyleSheets` (with a `<style>` fallback). Host page styles never leak in and viewer styles never leak out.
* **Eleven Pluggable Viewer Adapters:** Orchestrates `iiif`, `glb` (`.glb`/`.gltf` via `@micropasts/glb-model-viewer` **and** native Sketchfab 3D embeds), `splat` (3D Gaussian Splats via `@micropasts/splat-viewer`), `image` (full-bleed photography with overlaid captions), `linked-art`, `provenance`, `chrono`, `compare`, `narrative`, `dicom`, and `rti`—with graceful fallback cards whenever an optional peer package is not installed.
* **Guided & Freeform Modes:** Smooth `IntersectionObserver` scroll-syncing, autoplay tour mode, and automatic unlock into **Freeform** exploration whenever a visitor interacts with the stage—paired with a one-click return to the active beat’s curated `viewState`.
* **Opening Hero Splash & Institutional Branding:** Optional full-bleed exhibition cover screen with badge, subtitle, estimated read time, institutional logos, and customizable accent themes (`teal`, `indigo`, `amber`, `emerald`, `rose`) and font presets (`inter`, `editorial`, `humanist`, `geometric`, `accessible`).
* **Whole-Story ChronoMap & Timeline Spine:** Synchronized bottom chronology strip and one-click **ChronoMap** toggle plotting dated and geolocated beats across space and time.
* **Audio Guide & Per-Beat Audio Cues:** Persistent story-level audio bar plus per-beat inline audio notes with collapsible WCAG transcripts.
* **Citations, Sharing & Presentation Mode:** Built-in citation generator (APA, Chicago, BibTeX), `#beat=...` deep-link sharing, Presentation / Kiosk mode (`P`), and browser Fullscreen support.

### Layouts & Reading Experience

| Layout | Description |
| --- | --- |
| `folio` | Full-bleed stage with a collapsible translucent narrative rail overlaid on the left (ideal for IIIF and 3D exhibitions). |
| `split-left` | Fixed-width narrative rail on the left, interactive stage on the right. |
| `split-right` | Interactive stage on the left, narrative rail on the right. |
| `overlay` | Full-bleed stage with a floating compact narrative card anchored at the bottom-left. |
| `minimal` | Stage-only view controlled via toolbar, timeline strip, or keyboard shortcuts. |

### IIIF Deep Zoom, Annotations & Region Prompts

* **Hidden-Until-Activated Annotation Boxes:** Manifest annotation overlays remain hidden on the IIIF canvas by default so the artwork stays unobstructed.
* **Overlay Panel Annotation List:** IIIF Presentation v2 and v3 annotations (including `#xywh=`, `SpecificResource` with `FragmentSelector`, percentage fragments, polygons, and external annotation pages) are extracted automatically and listed as clickable pills in the narrative panel.
* **Click-to-Zoom & Text Display:** Clicking an annotation pill smoothly zooms to that region, highlights only the active box, and reveals the full annotation text both in the panel callout and in a bottom-right stage caption card.
* **Look Closer Education Prompts:** Attach a question, revealable curator answer, and a custom drawn `focusViewState.regionBox` (**Show on Stage**) to any beat.

### 3D Sculpture, Linked Art & Provenance

* **3D Models (`.glb`/`.gltf` & Sketchfab):** Point a `glb` beat at either a CORS-enabled `.glb`/`.gltf` URL (rendered via `@micropasts/glb-model-viewer` with camera presets) or a Sketchfab 3D model URL (`https://sketchfab.com/3d-models/...`), which automatically renders as an interactive embedded 3D viewport.
* **Semantic Records & Custody Timelines:** Embed CIDOC-CRM Linked Art JSON-LD directly in `beat.data` for `linked-art` and `provenance` beats.

### Story Builder & Multi-Step Templates

The bundled Story Builder (`demo.html?tab=builder`) provides a zero-backend curatorial authoring studio:

* **Four Multi-Step Templates:** Multi-Modal Object Study (6 steps), Findspot & Custody Journey (5 geolocated steps), Conservation & Imaging Dossier (5 steps), and Classroom Inquiry Trail (5 steps).
* **Visual `RegionBoxPicker`:** Fetches the beat’s IIIF canvas image and lets curators click-and-drag a normalized `regionBox` directly for the Look Closer prompt.
* **Nominatim Geocode Lookup:** Search historical or modern place names to populate `lat`/`lng` coordinates for ChronoMap.
* **Live Split Preview & Export:** Preview edits side-by-side in real time, download `story.json`, or export a self-contained `.html` exhibition file.

---

## Architecture

```text
src/
├── index.js                      # Public React, hook, schema, adapter & web component exports
├── web-component.js              # <micropasts-story-viewer> Open Shadow DOM custom element
├── schema/
│   └── storyManifest.js          # Validation, normalization, viewState & localization helpers
├── hooks/
│   ├── useStoryEngine.js         # Manifest loading, beat navigation, hash sync & autoplay
│   ├── useScrollSync.js          # IntersectionObserver scrollytelling synchronization
│   └── useAudioCue.js            # Per-beat audio playback state
├── components/
│   ├── StoryViewer.jsx           # Root orchestrator, layouts, modals & hotspot state
│   ├── NarrativeRail.jsx         # Folio, split & overlay beat cards, annotations & prompts
│   ├── StageHost.jsx             # Adapter dispatch and full-bleed layout coordination
│   ├── Toolbar.jsx               # Navigation, ChronoMap, mode toggle, i18n, reading settings
│   ├── TimelineStrip.jsx         # Bottom synchronized custody/chronology strip
│   ├── AudioGuideBar.jsx         # Story-level audio tour player
│   ├── CitationModal.jsx         # APA, Chicago & BibTeX citation generator
│   └── BeatAuthorDrawer.jsx      # Live viewState inspection & JSON export
└── adapters/
    ├── adapterRegistry.js        # registerAdapter, registerPackageLoader & lazy resolution
    └── stages/                   # IIIFStage, GlbStage, LinkedArtStage, ProvenanceStage,
                                  # ChronoStage, CompareStage, NarrativeStage, DicomStage, RtiStage
```

---

## Installation

```bash
npm install @micropasts/story-viewer
```

Required peer dependencies: `react >= 18.0.0`, `react-dom >= 18.0.0`.

### Optional Viewer Peer Dependencies

Install only the companion viewers your stories use (uninstalled optional viewers automatically render a clean fallback card):

```bash
npm install @micropasts/iiif-viewer @micropasts/glb-model-viewer \
  @micropasts/linked-art-viewer @micropasts/provenance-timeline \
  @micropasts/chrono-manifest
```

Additional optional peers: `@micropasts/splat-viewer`, `@micropasts/iiif-manifest-summary`, `@micropasts/dicom-viewer`, `@micropasts/rti-viewer`.

---

## Quick Start

### Shadow DOM Web Component (HTML)

```html
<script type="module">
  import '@micropasts/story-viewer';
</script>

<micropasts-story-viewer
  src="/stories/egyptian-sculpture.json"
  theme="light"
  layout="folio"
  mode="guided"
  style="display: block; height: 720px;"
></micropasts-story-viewer>
```

### React JSX Component

```jsx
import { StoryViewer, DEMO_STORY } from '@micropasts/story-viewer';

export function ExhibitionPage() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <StoryViewer
        storyData={DEMO_STORY}
        theme="light"
        layout="folio"
        mode="guided"
        onBeatChange={({ beat, index, total }) =>
          console.log(`Viewing ${index + 1}/${total}: ${beat.id}`)
        }
      />
    </div>
  );
}
```

### Programmatic / Inline Manifest

```js
import '@micropasts/story-viewer';

const viewer = document.querySelector('micropasts-story-viewer');
viewer.storyData = {
  id: 'my-exhibition',
  title: 'Inscriptions & Stone',
  layout: 'folio',
  chapters: [
    {
      id: 'ch-1',
      title: 'I. The Rosetta Stone',
      beats: [
        {
          id: 'beat-1',
          title: 'Hieroglyphic & Demotic Registers',
          viewer: 'iiif',
          src: 'https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json',
          narrative: 'Explore the 196 BCE Memphis Decree.',
          viewState: { canvasIndex: 0, regionBox: [0.1, 0.06, 0.8, 0.5] },
        },
      ],
    },
  ],
};
```

---

## Story Manifest (`story.json`) Reference

### Top-Level Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | Unique exhibition identifier (used for export filenames). |
| `title` | `string \| Record<lang, string>` | **Yes** | Story title (plain string or localized map). |
| `subtitle` | `string \| Record<lang, string>` | No | Subtitle shown in hero splash and narrative rail header. |
| `author` / `institution` | `string` | No | Curatorial credit and holding institution. |
| `license` | `string` | No | License string (default `"CC-BY-4.0"`). |
| `layout` | `"folio" \| "split-left" \| "split-right" \| "overlay" \| "minimal"` | No | Default layout mode. |
| `accent` | `"teal" \| "indigo" \| "amber" \| "emerald" \| "rose"` | No | Accent colour preset. |
| `font` | `"inter" \| "editorial" \| "humanist" \| "geometric" \| "accessible"` | No | Typography preset. |
| `languages` | `string[]` | No | Available ISO language codes (e.g. `["en", "fr"]`). |
| `hero` | `{ badge?, ctaLabel?, image?, overlayOpacity? }` | No | Full-screen opening cover splash configuration. |
| `logos` | `Array<{ url, alt?, href? }>` | No | Institutional logos shown in hero and toolbar. |
| `audioGuide` | `{ title?, src }` | No | Story-wide audio guide bar. |
| `timeline` | `{ title?, events: TimelineEvent[] }` | No | Synchronized custody/chronology strip events. |
| `chapters` | `Chapter[]` | **Yes** | Ordered chapters containing `beats` (or flat `beats` array). |

### Chapter & Beat Fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique beat identifier (used for `#beat=...` deep links). |
| `title` | `string \| LocalizedMap` | Beat heading. |
| `narrative` | `string \| LocalizedMap` | Markdown narrative supporting headings, quotes, lists, links, images, and `[[term\|definition]]` glossary tooltips. |
| `viewer` | `ViewerType` | Adapter key: `iiif`, `glb`, `splat`, `image`, `linked-art`, `provenance`, `chrono`, `dicom`, `rti`, `narrative`, `compare`. |
| `src` | `string` | Resource URL (IIIF manifest, `.glb` or Sketchfab URL, Gaussian Splat `.spz`/`.ply`/`.splat`/`.ksplat`/`.sog`/`.rad`, image URL, RTI/DICOM source). |
| `data` | `object` | Inline JSON-LD or structured payload (for `linked-art`, `provenance`, etc.). |
| `viewState` | `ViewState` | Curated camera, IIIF `regionBox`, lighting, or selected entity state. |
| `prompt` | `{ question?, answer?, hint?, focusViewState? }` | Look Closer inquiry card with revealable answer and **Show on Stage** zoom button. |
| `hotspots` | `Array<{ id?, label, viewState }>` | Custom clickable focus buttons listed alongside manifest annotations. |
| `media` | `Array<{ type, src, caption?, alt? }>` | Embedded `image`, `video`, or `audio` attachments in the beat card. |
| `audioCue` | `{ src, label?, transcript? }` | Inline audio note button with collapsible WCAG transcript. |
| `citations` | `Array<{ label, url }>` | External collection records and scholarly references. |
| `date` / `location` | `string` / `{ place?, lat?, lng? }` | Spatiotemporal metadata plotted automatically on ChronoMap. |
| `timelineEventId` | `string` | Links this beat to an entry in `story.timeline.events`. |
| `durationMs` | `number` | Autoplay dwell time in milliseconds (default `8000`). |

### Canonical `viewState` Shape

```json
{
  "canvasIndex": 0,
  "regionBox": [0.16, 0.34, 0.68, 0.34],
  "camera": { "position": [2.1, 1.65, 2.6], "target": [0, 0.3, 0], "fov": 38 },
  "selectedEntityId": "evt-1802-bm",
  "beforeUrl": "https://example.org/before.jpg",
  "afterUrl": "https://example.org/after.jpg",
  "beforeLabel": "Before Treatment",
  "afterLabel": "After Treatment",
  "lightAzimuth": 42,
  "lightElevation": 20,
  "shaderMode": "specular",
  "mmPerUnit": 1000,
  "measureUnit": "mm",
  "paged": false,
  "badge": "SPZ",
  "layerOpacity": 1.0
}
```

### Multilingual Localization

Any `title`, `subtitle`, `narrative`, `prompt.question`, `prompt.answer`, or hotspot `label` accepts either a plain string or an ISO-keyed object:

```json
{
  "languages": ["en", "fr"],
  "title": {
    "en": "Kingship, Ritual & Stone",
    "fr": "Royauté, rituel et pierre"
  }
}
```

### Inline Markdown & Glossary Tooltips

Beat narratives support standard Markdown (`## Headings`, `**bold**`, `*italic*`, `` `code` ``, `> blockquotes`, `- lists`, `[links](url)`, `![images](url)`) plus inline interactive glossary tooltips:

```markdown
Carved from [[granodiorite|A coarse-grained intrusive igneous rock quarried at Aswan.]].
```

---

## Viewer Adapters

### Built-In Adapters

| Type | Label | Backing Package / Engine | Notes |
| --- | --- | --- | --- |
| `iiif` | IIIF | `@micropasts/iiif-viewer` | Presentation v2/v3, hidden-until-activated annotations, smooth region zoom. |
| `glb` | 3D Model | `@micropasts/glb-model-viewer` / Sketchfab | Renders `.glb`/`.gltf` via Three.js or auto-embeds Sketchfab 3D model URLs. |
| `splat` | Splat 3D | `@micropasts/splat-viewer` | Optional lazy adapter for 3D Gaussian Splats (`.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, streamed `.rad`) with scale bar (`mmPerUnit`). |
| `image` | Image | Built-in | Full-bleed photography (`cover`/`contain`) with positioned, high-contrast overlaid caption & credit cards. |
| `linked-art` | Linked Art | `@micropasts/linked-art-viewer` | Interactive CIDOC-CRM Linked Art JSON-LD entity graph. |
| `provenance` | Provenance | `@micropasts/provenance-timeline` | Chronological custody & ownership chain visualization. |
| `chrono` | ChronoMap | `@micropasts/chrono-manifest` | Whole-story interactive map and chronological playback. |
| `compare` | Compare | Built-in | Keyboard-accessible before/after image curtain slider. |
| `narrative` | Narrative | Built-in | Full-bleed editorial essay plate with cover image and rich media. |
| `dicom` | DICOM | `@micropasts/dicom-viewer` | Optional lazy adapter for radiographic/CT heritage imaging. |
| `rti` | RTI | `@micropasts/rti-viewer` | Optional lazy adapter for interactive raking-light surface relighting. |

### Registering Custom Adapters & Package Loaders

```js
import { registerAdapter, registerPackageLoader } from '@micropasts/story-viewer';

// Register bundler-friendly dynamic imports for optional peer packages
registerPackageLoader('@micropasts/iiif-viewer', () => import('@micropasts/iiif-viewer'));
registerPackageLoader('@micropasts/splat-viewer', () => import('@micropasts/splat-viewer'));

// Register a custom viewer adapter
registerAdapter('custom-map', {
  label: 'Findspot Map',
  packageName: 'my-map-viewer',
  optional: true,
  render({ beat, viewState, theme, mode, onInteraction }) {
    return <MyMapComponent src={beat.src} center={viewState.center} onPan={onInteraction} />;
  },
});
```

---

## Institutional Theming & Branding (`--sv-*` Tokens & `::part()`)

Institutions (museums, libraries, universities, and archives) can align `<micropasts-story-viewer>` with their visual identity without sacrificing Shadow DOM isolation or breaking internal layouts.

### Why Design Tokens Instead of Arbitrary CSS Injection

`<micropasts-story-viewer>` intentionally does **not** inject raw external CSS files into its ShadowRoot:

* **Layout safety:** Host CMS rules (WordPress, Drupal, Bootstrap) cannot accidentally break `folio` overlays, z-index stacking, scroll containers, or OpenSeadragon / 3D canvases.
* **Upgrade stability:** Institutions target documented `--sv-*` custom properties and `::part(...)` landmarks instead of internal utility classes that may change across releases.
* **Security & portability:** `story.json` `themeVars` are strictly sanitized by `normalizeThemeVars()`—only `--sv-*` keys with safe scalar values (no semicolons, braces, HTML tags, or `url(...)`) are accepted.

### Supported `--sv-*` Design Tokens

| Token | Default | Controls |
| --- | --- | --- |
| `--sv-accent` | `#0f766e` | Primary brand fill (active buttons, progress bar, CTA button, active card border) |
| `--sv-accent-hover` | `#115e59` | Hover colour for primary brand buttons |
| `--sv-accent-soft` | `#f0fdfa` | Soft tinted background for active timeline pills, TOC items, and annotation chips |
| `--sv-accent-ink` | `#115e59` | High-contrast accent text paired with `--sv-accent-soft` and white surfaces |
| `--sv-accent-contrast` | `#ffffff` | Foreground text colour rendered on top of `--sv-accent` (ensure WCAG AA ≥ 4.5:1) |
| `--sv-bg` | `#f8fafc` | Outer viewer canvas and narrative rail backdrop |
| `--sv-surface` | `#ffffff` | Toolbar, beat cards, timeline strip, and audio guide surfaces |
| `--sv-text` | `#0f172a` | Primary body and heading text ink |
| `--sv-text-muted` | `#475569` | Secondary labels, captions, and metadata text |
| `--sv-border` | `#cbd5e1` | Standard hairline borders across cards and bars |
| `--sv-font-body` | `'Inter', sans-serif` | Body typeface (overrides the manifest `font` preset) |
| `--sv-font-heading` | `inherit` | Heading typeface (`h1`, `h2`, `h3`) |
| `--sv-font-mono` | `ui-monospace, ...` | Monospace metadata, dates, and code badges |
| `--sv-radius` | `0.5rem` | Border radius for outer frame and beat cards |

**Precedence order (highest wins):** React `themeVars` prop / `el.setThemeVars()` → `story.json` `themeVars` → host CSS `--sv-*` on `micropasts-story-viewer` → manifest `accent` / `font` presets → built-in defaults.

### Option 1: Host Page CSS (Pierces Shadow DOM)

CSS Custom Properties inherit naturally across the Open Shadow DOM boundary—no JavaScript required:

```css
/* In your museum or CMS stylesheet */
micropasts-story-viewer {
  --sv-accent: #7c2d12;
  --sv-accent-hover: #9a3412;
  --sv-accent-soft: #fff7ed;
  --sv-accent-ink: #7c2d12;
  --sv-accent-contrast: #ffffff;
  --sv-bg: #faf8f5;
  --sv-surface: #ffffff;
  --sv-text: #1c1917;
  --sv-border: #d6d3d1;
  --sv-font-heading: 'Georgia', serif;
  --sv-font-body: 'Source Sans 3', system-ui, sans-serif;
  --sv-radius: 0.25rem;
}
```

### Option 2: Declarative `themeVars` in `story.json`

Bundle institutional branding directly inside a portable `story.json` manifest (automatically sanitized by `normalizeThemeVars()`):

```json
{
  "id": "museum-exhibition",
  "title": "Stone & Script",
  "themeVars": {
    "--sv-accent": "#1e3a8a",
    "--sv-accent-hover": "#1d4ed8",
    "--sv-accent-soft": "#eff6ff",
    "--sv-accent-ink": "#1e3a8a",
    "--sv-font-heading": "'Plus Jakarta Sans', sans-serif",
    "--sv-radius": "0.375rem"
  },
  "chapters": [ ... ]
}
```

### Option 3: Programmatic `setThemeVars()` & React `themeVars` Prop

```js
// Web Component API (mirrors @micropasts/iiif-viewer)
const viewer = document.querySelector('micropasts-story-viewer');
viewer.setThemeVars({
  '--sv-accent': '#065f46',
  '--sv-accent-soft': '#ecfdf5',
  '--sv-font-body': "'Atkinson Hyperlegible', sans-serif",
});

// Clear a single token or reset all overrides
viewer.setThemeVars({ '--sv-font-body': null });
viewer.setThemeVars(null);
```

```jsx
// React JSX
<StoryViewer
  storyData={story}
  themeVars={{
    '--sv-accent': '#065f46',
    '--sv-accent-soft': '#ecfdf5',
  }}
/>
```

### Stable `::part(...)` Styling Hooks

For targeted styling on major landmarks without touching internal classes, use standard CSS Shadow Parts:

| Part | Element |
| --- | --- |
| `::part(root)` | Outer viewer frame |
| `::part(hero)` | Opening cover splash screen |
| `::part(toolbar)` | Top navigation bar |
| `::part(rail)` | Scrollable narrative rail container |
| `::part(card)` | Individual beat cards (`::part(card active)` for the active beat) |
| `::part(stage)` | Main interactive viewer stage |
| `::part(timeline)` | Bottom synchronized timeline strip |
| `::part(audio-guide)` | Exhibition audio guide bar |

```css
micropasts-story-viewer::part(toolbar) {
  border-bottom: 2px solid var(--sv-accent);
}

micropasts-story-viewer::part(card active) {
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.14);
}
```

### Mapping Bootstrap / Institutional CMS Variables

If your host site already exposes CSS variables (for example Bootstrap 5 or a museum design system), map them directly onto `<micropasts-story-viewer>`:

```css
micropasts-story-viewer {
  --sv-accent: var(--bs-primary, #0f766e);
  --sv-bg: var(--bs-body-bg, #f8fafc);
  --sv-text: var(--bs-body-color, #0f172a);
  --sv-border: var(--bs-border-color, #cbd5e1);
  --sv-font-body: var(--bs-body-font-family, 'Inter', sans-serif);
  --sv-radius: var(--bs-border-radius, 0.5rem);
}
```

> **WCAG Contrast Tip:** Whenever overriding `--sv-accent`, verify that `--sv-accent-contrast` on `--sv-accent` and `--sv-accent-ink` on `--sv-accent-soft` / `--sv-surface` achieve at least **4.5:1** contrast for normal text (WCAG 2.1 AA).

---

## API Reference

### Web Component Attributes & Properties

| HTML Attribute | JS Property | Values | Default | Description |
| --- | --- | --- | --- | --- |
| `src` | `src` | URL string | `""` | Remote or local `story.json` URL |
| — | `storyData` | `object \| string` | `null` | Direct programmatic manifest object or JSON string |
| `theme` | `theme` | `"light" \| "dark" \| "auto"` | `"auto"` | Theme preference inside Shadow DOM |
| `layout` | `layout` | `"folio" \| "split-left" \| "split-right" \| "overlay" \| "minimal"` | `"split-left"` | Stage and narrative rail layout |
| `mode` | `mode` | `"guided" \| "freeform"` | `"guided"` | Editorial tour vs. freeform exploration |
| `initial-beat` | `initialBeat` | Beat ID or index | `""` | Starting beat (also syncs with `#beat=...`) |
| `enable-authoring` | `enableAuthoring` | `"true"` / boolean | `false` | Shows the Curator View-State Capture drawer button |

### React `<StoryViewer>` Props

Accepts all properties above plus `syncHash` (default `true`), `className`, and callback props: `onStoryLoaded`, `onBeatChange`, `onModeChange`, `onViewStateCaptured`, and `onStoryError`.

### Custom DOM Events

All events dispatch with `{ bubbles: true, composed: true }` so listeners outside the Shadow DOM receive them:

| Event | `event.detail` Payload |
| --- | --- |
| `story-loaded` | `{ story, beatCount }` |
| `beat-change` | `{ beat, index, total, chapterId }` |
| `mode-change` | `{ mode, reason }` |
| `viewstate-captured` | `{ beatId, viewState }` |
| `story-error` | `{ message }` |

### Exported Hooks & Schema Helpers

- **Hooks:** `useStoryEngine`, `useScrollSync`, `useAudioCue`
- **Schema helpers:** `validateStoryManifest`, `normalizeStoryManifest`, `normalizeViewState`, `flattenBeats`, `VIEWER_TYPES`, `LAYOUT_MODES`, `THEME_MODES`, `STORY_MODES`
- **Built-in Demo:** `DEMO_STORY` (British Museum Egyptian Archaeology exhibition featuring 7 interactive 3D monuments and the Rosetta Stone IIIF manifest)

---

## Keyboard Shortcuts & Accessibility

| Key | Action |
| --- | --- |
| `ArrowDown` / `J` | Next beat |
| `ArrowUp` / `K` | Previous beat |
| `Space` | Play / pause guided tour autoplay |
| `M` | Toggle Table of Contents dialog |
| `E` | Toggle Guided / Freeform mode |
| `R` | Return to active beat’s curated `viewState` |
| `P` | Toggle Presentation / Kiosk mode |
| `Escape` | Close open dialogs or exit Presentation mode |

**Accessibility features:** ARIA live announcements on beat changes, keyboard-navigable beat cards and compare curtain slider, reading settings popover (100% / 115% / 130% text scale, relaxed line spacing, high contrast), Atkinson Hyperlegible font preset, and collapsible WCAG transcripts for audio cues.

---

## Curator View-State Capture & Story Builder

- Set `enable-authoring="true"` on `<micropasts-story-viewer>` (or `enableAuthoring` in React) to reveal the **Curator View-State Capture** drawer for inspecting live `viewState`, copying JSON, and downloading an updated `story.json`.
- Launch the full **Story Builder** in the demo site (`demo.html?tab=builder`) to author chapters, draw IIIF region boxes visually, geocode locations, pick from 4 multi-step templates, and export standalone HTML exhibitions.

---

## Local Development, Testing & GitHub Pages Build

```bash
# Install dependencies
npm install

# Run unit tests (Vitest)
npm test

# Start local multi-page site & demo dev server
npm run dev

# Build reusable ES & UMD library bundles into dist/
npm run build

# Build multi-page GitHub Pages site (index.html, demo.html, docs.html) into docs/
npm run build:docs
```

---

## AI-Assisted Development Disclosure

Portions of this codebase, including component scaffolding, adapter architecture, Shadow DOM wrapper integration, demo story curation, and documentation, were developed with assistance from AI coding tools alongside human architectural direction, review, and verification.

## License

MIT — see [LICENSE](./LICENSE).
