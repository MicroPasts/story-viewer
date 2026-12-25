import React from 'react';

export function resolveEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();

  // YouTube: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/shorts/ID, youtube.com/embed/ID
  const ytMatch = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch) {
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`;
  }

  // Vimeo: vimeo.com/123456789
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

export function MediaPlayer({ item, fallbackAlt = 'Story media', compact = false }) {
  if (!item?.src) return null;

  if (item.type === 'video') {
    const embedUrl = resolveEmbedUrl(item.src);
    if (embedUrl) {
      return (
        <div className="relative w-full aspect-video rounded overflow-hidden bg-slate-900">
          <iframe
            src={embedUrl}
            title={item.caption || fallbackAlt}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      );
    }
    return (
      <video
        controls
        playsInline
        className={`w-full rounded bg-black ${compact ? 'max-h-48' : 'max-h-80'}`}
        src={item.src}
      />
    );
  }

  if (item.type === 'audio') {
    return <audio controls className={`w-full ${compact ? 'h-8' : ''}`} src={item.src} />;
  }

  return (
    <img
      src={item.src}
      alt={item.alt || item.caption || fallbackAlt}
      loading="lazy"
      className={`w-full rounded ${compact ? 'max-h-48 object-cover' : 'max-h-96 object-contain'}`}
    />
  );
}
