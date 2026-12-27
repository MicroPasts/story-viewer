import React from 'react';
import { renderMarkdown } from '../../utils/markdownRenderer';
import { MediaPlayer } from '../../utils/mediaEmbed';
import { localize } from '../../schema/storyManifest';

export function NarrativeStage({ beat, activeLang = 'en' }) {
  const mediaList = Array.isArray(beat.media) ? beat.media : [];
  const chapterTitle = localize(beat.chapterTitle, activeLang) || 'Editorial Narrative Panel';
  const titleText = localize(beat.title, activeLang);
  const narrativeText = localize(beat.narrative, activeLang);

  return (
    <div className="w-full h-full overflow-y-auto overscroll-contain story-scroll bg-slate-50 relative flex justify-center">
      {beat.coverImage && (
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={beat.coverImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/85 to-slate-50/60" />
        </div>
      )}

      <article className="relative z-10 max-w-2xl w-full p-6 sm:p-10 space-y-6 my-auto">
        <header className="space-y-2 border-b border-slate-200 pb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold">
            {chapterTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {titleText}
          </h2>
        </header>

        {narrativeText && (
          <div className="text-base leading-relaxed text-slate-700">
            {renderMarkdown(narrativeText)}
          </div>
        )}

        {mediaList.length > 0 && (
          <div className="space-y-4">
            {mediaList.map((item, idx) => (
              <figure
                key={idx}
                className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm"
              >
                <MediaPlayer item={item} fallbackAlt={beat.title} />
                {item.caption && (
                  <figcaption className="mt-2 text-xs text-slate-600">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
