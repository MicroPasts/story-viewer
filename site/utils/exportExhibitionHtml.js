function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMarkdownHtml(md) {
  if (!md) return '';
  const lines = String(md).split('\n');
  const out = [];
  let inList = false;

  const formatInline = (text) => {
    let html = escapeHtml(text);
    // [[term|definition]] glossary popovers
    html = html.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, term, def) => {
      return `<span class="glossary-term" tabindex="0" title="${def}">${term}<span class="glossary-tip">${def}</span></span>`;
    });
    // Links [label](url)
    html = html.replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>'
    );
    // Bold **text**
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic *text*
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return html;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      continue;
    }
    if (line.startsWith('### ')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h4>${formatInline(line.slice(4))}</h4>`);
    } else if (line.startsWith('## ')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h3>${formatInline(line.slice(3))}</h3>`);
    } else if (line.startsWith('> ')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<blockquote>${formatInline(line.slice(2))}</blockquote>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${formatInline(line.slice(2))}</li>`);
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<p>${formatInline(line)}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  return out.join('\n');
}

function toEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace(/^\//, '');
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function renderMediaBlock(beat) {
  const parts = [];
  if (beat.media?.image) {
    parts.push(
      `<figure class="media-figure"><img src="${escapeHtml(beat.media.image)}" alt="${escapeHtml(
        beat.media.caption || beat.title
      )}" loading="lazy" />${
        beat.media.caption ? `<figcaption>${escapeHtml(beat.media.caption)}</figcaption>` : ''
      }</figure>`
    );
  }
  if (beat.media?.video) {
    const embed = toEmbedUrl(beat.media.video);
    if (embed) {
      parts.push(
        `<div class="video-wrap"><iframe src="${escapeHtml(
          embed
        )}" title="${escapeHtml(beat.title)}" frameborder="0" allowfullscreen loading="lazy"></iframe></div>`
      );
    } else {
      parts.push(
        `<video controls class="media-video" src="${escapeHtml(beat.media.video)}"></video>`
      );
    }
  }
  if (beat.audioCue?.src) {
    parts.push(
      `<div class="audio-box">
        <div class="audio-label">${escapeHtml(beat.audioCue.label || 'Audio Note')}</div>
        <audio controls src="${escapeHtml(beat.audioCue.src)}"></audio>
        ${
          beat.audioCue.transcript
            ? `<details class="transcript"><summary>Read transcript</summary><p>${escapeHtml(
                beat.audioCue.transcript
              )}</p></details>`
            : ''
        }
      </div>`
    );
  }
  if (!parts.length && beat.src) {
    parts.push(
      `<div class="resource-card">
        <span class="badge">${escapeHtml(beat.viewer || 'resource')}</span>
        <p class="resource-label">Linked Museum Resource</p>
        <a href="${escapeHtml(beat.src)}" target="_blank" rel="noreferrer">${escapeHtml(beat.src)}</a>
      </div>`
    );
  }
  return parts.join('\n');
}

export function buildExhibitionHtml(story) {
  const chapters = story.chapters || [];
  const totalBeats = chapters.reduce((acc, ch) => acc + (ch.beats?.length || 0), 0);
  const readMins = Math.max(2, Math.ceil(totalBeats * 0.8));

  const navLinks = chapters
    .map(
      (ch, idx) =>
        `<a href="#ch-${escapeHtml(ch.id || idx)}" class="nav-link">${idx + 1}. ${escapeHtml(
          ch.title
        )}</a>`
    )
    .join('');

  const chaptersHtml = chapters
    .map((ch, cIdx) => {
      const beatsHtml = (ch.beats || [])
        .map((b, bIdx) => {
          const metaBits = [
            b.viewer ? `<span class="badge">${escapeHtml(b.viewer)}</span>` : '',
            b.date ? `<span class="meta-chip">${escapeHtml(b.date)}</span>` : '',
            b.location?.label
              ? `<span class="meta-chip">${escapeHtml(b.location.label)}</span>`
              : '',
          ]
            .filter(Boolean)
            .join('');

          const citationsHtml =
            b.citations && b.citations.length
              ? `<div class="citations">${b.citations
                  .map(
                    (c) =>
                      `<a href="${escapeHtml(c.url || '#')}" target="_blank" rel="noreferrer">${escapeHtml(
                        c.label || c.url
                      )}</a>`
                  )
                  .join(' · ')}</div>`
              : '';

          return `<article class="beat-card" id="beat-${escapeHtml(b.id || `${cIdx}-${bIdx}`)}">
            <div class="beat-text">
              <div class="beat-meta">${metaBits}</div>
              <h3>${escapeHtml(b.title)}</h3>
              <div class="prose">${renderMarkdownHtml(b.narrative)}</div>
              ${citationsHtml}
            </div>
            <div class="beat-media">${renderMediaBlock(b)}</div>
          </article>`;
        })
        .join('\n');

      return `<section class="chapter" id="ch-${escapeHtml(ch.id || cIdx)}">
        <div class="chapter-head">
          <span class="chapter-num">Chapter ${cIdx + 1}</span>
          <h2>${escapeHtml(ch.title)}</h2>
        </div>
        ${beatsHtml}
      </section>`;
    })
    .join('\n');

  const safeJson = JSON.stringify(story, null, 2).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(story.title || 'Digital Exhibition')}</title>
  <style>
    :root { --teal: #0f766e; --slate-900: #0f172a; --slate-700: #334155; --slate-500: #64748b; --slate-200: #e2e8f0; --bg: #f8fafc; }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--slate-900); line-height: 1.65; }
    .hero { position: relative; min-height: 62vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 4rem 1.5rem; background: #0f172a; color: #fff; overflow: hidden; }
    .hero-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.28; }
    .hero-inner { position: relative; z-index: 2; max-width: 760px; }
    .hero-badge { display: inline-block; padding: 0.25rem 0.75rem; border-radius: 999px; border: 1px solid rgba(94,234,212,0.4); background: rgba(15,118,110,0.3); color: #99f6e4; font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; }
    .hero h1 { font-size: clamp(2rem, 5vw, 3.25rem); margin: 1rem 0 0.75rem; line-height: 1.12; }
    .hero p { color: #cbd5e1; font-size: 1.05rem; margin: 0 auto 1.25rem; max-width: 620px; }
    .hero-meta { font-size: 0.8rem; color: #94a3b8; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .top-nav { position: sticky; top: 0; z-index: 20; display: flex; gap: 0.5rem; overflow-x: auto; padding: 0.75rem 1.5rem; background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); border-bottom: 1px solid var(--slate-200); }
    .nav-link { white-space: nowrap; font-size: 0.8rem; font-weight: 600; color: var(--slate-700); text-decoration: none; padding: 0.35rem 0.75rem; border-radius: 999px; border: 1px solid var(--slate-200); }
    .nav-link:hover { border-color: var(--teal); color: var(--teal); }
    main { max-width: 1120px; margin: 0 auto; padding: 2.5rem 1.5rem 5rem; }
    .chapter { margin-bottom: 3.5rem; }
    .chapter-head { border-bottom: 2px solid var(--slate-200); padding-bottom: 0.5rem; margin-bottom: 1.5rem; }
    .chapter-num { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--teal); font-family: ui-monospace, monospace; }
    .chapter-head h2 { margin: 0.2rem 0 0; font-size: 1.65rem; }
    .beat-card { display: grid; grid-template-columns: 1fr; gap: 1.5rem; background: #fff; border: 1px solid var(--slate-200); border-radius: 0.9rem; padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: 0 1px 3px rgba(15,23,42,0.04); }
    @media (min-width: 860px) { .beat-card { grid-template-columns: 1.1fr 0.9fr; align-items: start; } }
    .beat-meta { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.6rem; }
    .badge { display: inline-block; padding: 0.15rem 0.55rem; border-radius: 999px; background: #f0fdfa; border: 1px solid #99f6e4; color: #115e59; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; font-family: ui-monospace, monospace; }
    .meta-chip { display: inline-block; padding: 0.15rem 0.55rem; border-radius: 999px; background: #f1f5f9; color: var(--slate-700); font-size: 0.72rem; font-family: ui-monospace, monospace; }
    .beat-text h3 { margin: 0 0 0.75rem; font-size: 1.25rem; }
    .prose p { margin: 0 0 0.85rem; color: var(--slate-700); }
    .prose blockquote { margin: 0.85rem 0; padding-left: 1rem; border-left: 3px solid var(--teal); color: var(--slate-700); font-style: italic; }
    .prose a { color: var(--teal); }
    .glossary-term { position: relative; border-bottom: 1px dashed var(--teal); color: #115e59; font-weight: 600; cursor: help; }
    .glossary-tip { display: none; position: absolute; left: 0; bottom: 125%; width: 240px; padding: 0.5rem 0.65rem; border-radius: 0.5rem; background: var(--slate-900); color: #fff; font-size: 0.75rem; font-weight: 400; line-height: 1.4; z-index: 30; box-shadow: 0 8px 20px rgba(0,0,0,0.2); }
    .glossary-term:hover .glossary-tip, .glossary-term:focus .glossary-tip { display: block; }
    .media-figure { margin: 0; }
    .media-figure img { width: 100%; border-radius: 0.6rem; border: 1px solid var(--slate-200); display: block; }
    .media-figure figcaption { font-size: 0.78rem; color: var(--slate-500); margin-top: 0.45rem; }
    .video-wrap { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 0.6rem; background: #000; }
    .video-wrap iframe { position: absolute; inset: 0; width: 100%; height: 100%; }
    .media-video { width: 100%; border-radius: 0.6rem; }
    .audio-box { margin-top: 0.75rem; padding: 0.85rem; border-radius: 0.6rem; background: #f8fafc; border: 1px solid var(--slate-200); }
    .audio-label { font-size: 0.78rem; font-weight: 600; color: var(--slate-700); margin-bottom: 0.4rem; }
    .audio-box audio { width: 100%; }
    .transcript { margin-top: 0.5rem; font-size: 0.8rem; color: var(--slate-700); }
    .resource-card { padding: 1rem; border-radius: 0.6rem; background: #f8fafc; border: 1px dashed var(--slate-200); }
    .resource-label { font-size: 0.78rem; font-weight: 600; margin: 0.4rem 0 0.2rem; }
    .resource-card a { font-size: 0.78rem; word-break: break-all; color: var(--teal); }
    .citations { margin-top: 0.85rem; padding-top: 0.6rem; border-top: 1px solid var(--slate-200); font-size: 0.78rem; }
    .citations a { color: var(--teal); text-decoration: none; }
    footer { text-align: center; padding: 2rem 1rem; font-size: 0.8rem; color: var(--slate-500); border-top: 1px solid var(--slate-200); }
    @media print { .top-nav { display: none; } .hero { min-height: auto; background: #fff; color: #000; border-bottom: 2px solid #000; } .hero p, .hero-meta { color: #333; } .beat-card { break-inside: avoid; box-shadow: none; } }
  </style>
</head>
<body>
  <header class="hero">
    ${story.hero?.image ? `<img class="hero-bg" src="${escapeHtml(story.hero.image)}" alt="" />` : ''}
    <div class="hero-inner">
      <span class="hero-badge">${escapeHtml(story.hero?.badge || story.institution || 'Digital Exhibition')}</span>
      <h1>${escapeHtml(story.title || 'Untitled Exhibition')}</h1>
      ${story.subtitle ? `<p>${escapeHtml(story.subtitle)}</p>` : ''}
      <div class="hero-meta">${totalBeats} Plates · ~${readMins} min read${story.author ? ` · ${escapeHtml(story.author)}` : ''}</div>
    </div>
  </header>
  ${chapters.length > 1 ? `<nav class="top-nav" aria-label="Chapters">${navLinks}</nav>` : ''}
  <main>
    ${chaptersHtml}
  </main>
  <footer>Exported from @micropasts/story-viewer</footer>
  <script id="story-data" type="application/json">${safeJson}</script>
</body>
</html>`;
}
