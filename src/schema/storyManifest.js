export const VIEWER_TYPES = [
  'iiif',
  'glb',
  'linked-art',
  'provenance',
  'chrono',
  'dicom',
  'rti',
  'narrative',
  'compare',
  'image',
  'splat',
];
export const LAYOUT_MODES = ['folio', 'split-left', 'split-right', 'overlay', 'minimal'];
export const THEME_MODES = ['light', 'dark', 'auto'];
export const ACCENT_THEMES = ['teal', 'indigo', 'amber', 'emerald', 'rose'];
export const FONT_PRESETS = ['inter', 'editorial', 'humanist', 'geometric', 'accessible'];
export const STORY_MODES = ['guided', 'freeform'];
export const THEME_VAR_KEYS = [
  '--sv-accent',
  '--sv-accent-hover',
  '--sv-accent-soft',
  '--sv-accent-ink',
  '--sv-accent-contrast',
  '--sv-bg',
  '--sv-surface',
  '--sv-text',
  '--sv-text-muted',
  '--sv-border',
  '--sv-font-body',
  '--sv-font-heading',
  '--sv-font-mono',
  '--sv-radius',
];

/**
 * Sanitize a map of --sv-* CSS custom properties.
 * Rejects non---sv-* keys and unsafe CSS syntax (semicolons, braces, url(), HTML tags).
 */
export function normalizeThemeVars(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  for (const [key, val] of Object.entries(raw)) {
    if (!/^--sv-[a-z0-9-]+$/i.test(key)) continue;
    if (val === null || val === undefined) continue;
    const str = String(val).trim();
    if (!str || /[;{}<>]|url\s*\(/i.test(str)) continue;
    out[key] = str;
  }
  return out;
}

/**
 * Resolve a plain string or multi-language map ({ en: '...', fr: '...' }) to a string.
 */
export function localize(value, lang = 'en') {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return String(value[lang] ?? value.en ?? Object.values(value)[0] ?? '');
  }
  return '';
}

/**
 * Read the exact translation string for `lang` without falling back to another language.
 * Used by authoring UIs so untranslated fields show as empty instead of overwriting the primary language.
 */
export function getLangText(value, lang = 'en', primaryLang = 'en') {
  if (typeof value === 'string') {
    return lang === primaryLang ? value : '';
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return typeof value[lang] === 'string' ? value[lang] : '';
  }
  return '';
}

/**
 * Update a plain string or localized map for `lang`, promoting strings to `{ [primaryLang]: prev, [lang]: next }`
 * whenever multiple languages exist or editing a non-primary language.
 */
export function setLangText(prev, lang = 'en', nextText = '', languages = ['en']) {
  const primaryLang = (Array.isArray(languages) && languages[0]) || 'en';
  const multi = (Array.isArray(languages) && languages.length > 1) || lang !== primaryLang;
  if (!multi && (typeof prev !== 'object' || prev === null)) {
    return nextText;
  }
  const base =
    prev && typeof prev === 'object' && !Array.isArray(prev)
      ? { ...prev }
      : typeof prev === 'string' && prev
      ? { [primaryLang]: prev }
      : {};
  base[lang] = nextText;
  return base;
}

/**
 * Normalize a beat viewState into the canonical serialisable shape.
 * Unknown custom properties are preserved so third-party adapters can extend it.
 */
export function normalizeViewState(raw = {}) {
  if (!raw || typeof raw !== 'object') return {};

  const out = { ...raw };

  if (raw.camera && typeof raw.camera === 'object') {
    out.camera = {
      position: Array.isArray(raw.camera.position) ? raw.camera.position.map(Number) : undefined,
      target: Array.isArray(raw.camera.target) ? raw.camera.target.map(Number) : undefined,
      fov: raw.camera.fov !== undefined ? Number(raw.camera.fov) : undefined,
    };
  }

  if (Array.isArray(raw.regionBox) && raw.regionBox.length === 4) {
    out.regionBox = raw.regionBox.map((n) => Math.max(0, Math.min(1, Number(n) || 0)));
  }

  if (raw.canvasIndex !== undefined) {
    out.canvasIndex = Math.max(0, parseInt(raw.canvasIndex, 10) || 0);
  }

  if (raw.zoom !== undefined) {
    out.zoom = Number(raw.zoom);
  }

  if (Array.isArray(raw.center) && raw.center.length === 2) {
    out.center = [Number(raw.center[0]) || 0, Number(raw.center[1]) || 0];
  }

  if (raw.lightAzimuth !== undefined) {
    out.lightAzimuth = Number(raw.lightAzimuth);
  }
  if (raw.lightElevation !== undefined) {
    out.lightElevation = Number(raw.lightElevation);
  }
  if (raw.shaderMode !== undefined) {
    out.shaderMode = String(raw.shaderMode);
  }

  if (raw.sliceIndex !== undefined) {
    out.sliceIndex = Math.max(0, parseInt(raw.sliceIndex, 10) || 0);
  }
  if (raw.preset !== undefined) {
    out.preset = String(raw.preset);
  }
  if (raw.mprLayout !== undefined) {
    out.mprLayout = String(raw.mprLayout);
  }

  if (raw.layerOpacity !== undefined) {
    out.layerOpacity = Math.max(0, Math.min(1, Number(raw.layerOpacity)));
  }

  if (raw.selectedEntityId !== undefined) {
    out.selectedEntityId = String(raw.selectedEntityId);
  }

  if (raw.mmPerUnit !== undefined && raw.mmPerUnit !== null && raw.mmPerUnit !== '') {
    const n = Number(raw.mmPerUnit);
    if (Number.isFinite(n) && n > 0) out.mmPerUnit = n;
  }
  if (raw.measureUnit !== undefined && ['mm', 'cm', 'in'].includes(String(raw.measureUnit))) {
    out.measureUnit = String(raw.measureUnit);
  }
  if (raw.paged !== undefined) {
    out.paged = Boolean(raw.paged);
  }
  if (raw.badge !== undefined) {
    out.badge = String(raw.badge);
  }

  return out;
}

/**
 * Validate a raw story manifest JSON object.
 * Returns { valid: boolean, errors: string[], warnings: string[] }.
 */
export function validateStoryManifest(raw) {
  const errors = [];
  const warnings = [];

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, errors: ['Story manifest must be a JSON object.'], warnings };
  }

  if (
    !raw.title ||
    (typeof raw.title !== 'string' && (typeof raw.title !== 'object' || Array.isArray(raw.title)))
  ) {
    errors.push('Manifest requires a string or localized object "title".');
  }

  const hasChapters = Array.isArray(raw.chapters) && raw.chapters.length > 0;
  const hasFlatBeats = Array.isArray(raw.beats) && raw.beats.length > 0;

  if (!hasChapters && !hasFlatBeats) {
    errors.push('Manifest must contain a non-empty "chapters" array (or "beats" array).');
  }

  if (raw.theme && !THEME_MODES.includes(raw.theme)) {
    warnings.push(`Unknown theme "${raw.theme}"; defaulting to "auto".`);
  }

  if (raw.layout && !LAYOUT_MODES.includes(raw.layout)) {
    warnings.push(`Unknown layout "${raw.layout}"; defaulting to "split-left".`);
  }

  const chapters = hasChapters
    ? raw.chapters
    : hasFlatBeats
    ? [{ id: 'ch-1', title: raw.title || 'Story', beats: raw.beats }]
    : [];

  const seenBeatIds = new Set();

  chapters.forEach((ch, chIdx) => {
    if (!ch || typeof ch !== 'object') {
      errors.push(`Chapter at index ${chIdx} must be an object.`);
      return;
    }
    if (!Array.isArray(ch.beats) || ch.beats.length === 0) {
      errors.push(`Chapter "${ch.title || ch.id || chIdx}" must contain at least one beat.`);
      return;
    }
    ch.beats.forEach((beat, bIdx) => {
      if (!beat || typeof beat !== 'object') {
        errors.push(`Beat at chapter ${chIdx}, index ${bIdx} must be an object.`);
        return;
      }
      const beatId = beat.id || `beat-${chIdx + 1}-${bIdx + 1}`;
      if (seenBeatIds.has(beatId)) {
        warnings.push(`Duplicate beat id "${beatId}".`);
      }
      seenBeatIds.add(beatId);

      if (!beat.viewer || typeof beat.viewer !== 'string') {
        errors.push(`Beat "${beatId}" is missing a "viewer" adapter identifier.`);
      }
      if (!beat.title && !beat.narrative) {
        warnings.push(`Beat "${beatId}" has neither "title" nor "narrative".`);
      }
    });
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Normalize a story manifest into a predictable internal structure.
 */
export function normalizeStoryManifest(raw) {
  const validation = validateStoryManifest(raw);
  if (!validation.valid) {
    throw new Error(validation.errors.join(' '));
  }

  const rawChapters =
    Array.isArray(raw.chapters) && raw.chapters.length > 0
      ? raw.chapters
      : [{ id: 'ch-1', title: raw.title || 'Narrative', beats: raw.beats || [] }];

  const chapters = rawChapters.map((ch, chIdx) => {
    const chapterId = ch.id || `ch-${chIdx + 1}`;
    const beats = (ch.beats || []).map((beat, bIdx) => {
      const beatId = beat.id || `beat-${chIdx + 1}-${bIdx + 1}`;
      return {
        id: beatId,
        chapterId,
        chapterTitle: ch.title || `Chapter ${chIdx + 1}`,
        title: beat.title || `Beat ${bIdx + 1}`,
        narrative: beat.narrative || '',
        viewer: String(beat.viewer || 'iiif').toLowerCase(),
        src: beat.src || '',
        summarySrc: beat.summarySrc || '',
        data: beat.data ?? null,
        viewState: normalizeViewState(beat.viewState || {}),
        citations: Array.isArray(beat.citations)
          ? beat.citations.filter((c) => c && (c.label || c.url))
          : [],
        media: Array.isArray(beat.media)
          ? beat.media
              .filter((m) => m && m.src)
              .map((m) => ({
                type: ['image', 'video', 'audio'].includes(m.type) ? m.type : 'image',
                src: String(m.src),
                caption: m.caption || '',
                alt: m.alt || '',
              }))
          : [],
        audioCue: beat.audioCue && typeof beat.audioCue === 'object' ? beat.audioCue : null,
        compare: beat.compare && typeof beat.compare === 'object' ? beat.compare : null,
        hotspots: Array.isArray(beat.hotspots)
          ? beat.hotspots
              .filter((h) => h && h.label)
              .map((h, hIdx) => ({
                id: h.id || `${beatId}-hs-${hIdx + 1}`,
                label: h.label,
                viewState: normalizeViewState(h.viewState || {}),
              }))
          : [],
        prompt:
          beat.prompt &&
          typeof beat.prompt === 'object' &&
          (beat.prompt.question || beat.prompt.focusViewState)
            ? {
                question: beat.prompt.question || '',
                hint: beat.prompt.hint || '',
                answer: beat.prompt.answer || '',
                focusViewState: beat.prompt.focusViewState
                  ? normalizeViewState(beat.prompt.focusViewState)
                  : null,
              }
            : null,
        coverImage: beat.coverImage ? String(beat.coverImage) : '',
        timelineEventId: beat.timelineEventId || null,
        date: beat.date ? String(beat.date) : '',
        location:
          beat.location && typeof beat.location === 'object'
            ? {
                lat:
                  beat.location.lat !== '' && beat.location.lat !== undefined
                    ? Number(beat.location.lat)
                    : undefined,
                lng:
                  beat.location.lng !== '' && beat.location.lng !== undefined
                    ? Number(beat.location.lng)
                    : undefined,
                place: beat.location.place ? String(beat.location.place) : '',
              }
            : null,
        caption: beat.caption || '',
        sourceUrl: beat.sourceUrl || beat.src || '',
        durationMs: Number(beat.durationMs) > 0 ? Number(beat.durationMs) : 8000,
      };
    });

    return {
      id: chapterId,
      title: ch.title || `Chapter ${chIdx + 1}`,
      description: ch.description || '',
      beats,
    };
  });

  return {
    id: raw.id || 'untitled-story',
    title: raw.title || 'Untitled Heritage Story',
    subtitle: raw.subtitle || '',
    author: raw.author || '',
    institution: raw.institution || '',
    license: raw.license || 'CC-BY-4.0',
    theme: THEME_MODES.includes(raw.theme) ? raw.theme : 'auto',
    accent: ACCENT_THEMES.includes(raw.accent) ? raw.accent : 'teal',
    font: FONT_PRESETS.includes(raw.font) ? raw.font : 'inter',
    themeVars: normalizeThemeVars(raw.themeVars),
    logos: Array.isArray(raw.logos)
      ? raw.logos
          .filter((l) => l && l.url)
          .map((l) => ({
            url: String(l.url),
            alt: l.alt ? String(l.alt) : 'Institutional logo',
            href: l.href ? String(l.href) : '',
          }))
      : [],
    layout:
      raw.layout === 'shorthand'
        ? 'folio'
        : LAYOUT_MODES.includes(raw.layout)
        ? raw.layout
        : 'split-left',
    timeline: raw.timeline && typeof raw.timeline === 'object' ? raw.timeline : null,
    hero: raw.hero && typeof raw.hero === 'object' ? raw.hero : null,
    audioGuide: raw.audioGuide && typeof raw.audioGuide === 'object' ? raw.audioGuide : null,
    languages:
      Array.isArray(raw.languages) && raw.languages.length > 0
        ? raw.languages.map((l) => String(l).toLowerCase())
        : ['en'],
    chapters,
    warnings: validation.warnings,
  };
}

/**
 * Flatten chapters into an ordered array of beats with global index metadata.
 */
export function flattenBeats(story) {
  if (!story || !Array.isArray(story.chapters)) return [];
  const flat = [];
  story.chapters.forEach((chapter, chapterIndex) => {
    (chapter.beats || []).forEach((beat, beatInChapterIndex) => {
      flat.push({
        ...beat,
        globalIndex: flat.length,
        chapterIndex,
        beatInChapterIndex,
      });
    });
  });
  return flat;
}
