import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { localize } from '../../schema/storyManifest';

const POSITION_CLASSES = {
  'bottom-right': 'bottom-4 right-4 sm:bottom-6 sm:right-6 text-left',
  'bottom-left': 'bottom-4 left-4 sm:bottom-6 sm:left-6 text-left',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 sm:bottom-6 text-center',
  'top-left': 'top-4 left-4 sm:top-6 sm:left-6 text-left',
  center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center',
};

export function ImageStage({ beat, viewState = {}, activeLang = 'en' }) {
  const imgSrc = beat.src || beat.coverImage || beat.media?.[0]?.src || '';
  const altText =
    localize(viewState.alt, activeLang) ||
    localize(beat.caption, activeLang) ||
    localize(beat.title, activeLang) ||
    'Exhibition image';
  const overlayTitle = localize(viewState.overlayTitle, activeLang) || '';
  const captionText =
    localize(beat.caption, activeLang) || localize(viewState.overlayCaption, activeLang) || '';
  const creditText = localize(viewState.overlayCredit, activeLang) || '';
  const imageFit = viewState.imageFit === 'contain' ? 'object-contain' : 'object-cover';
  const positionKey = POSITION_CLASSES[viewState.captionPosition]
    ? viewState.captionPosition
    : 'bottom-right';
  const isLightCard = viewState.captionTheme === 'light';
  const hasOverlay = Boolean(overlayTitle || captionText || creditText);

  if (!imgSrc) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-slate-300">
        <div className="max-w-sm rounded-xl border border-slate-700 bg-slate-950/90 p-6 space-y-2.5 shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center mx-auto">
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-sm font-semibold text-white">Image Section</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Add an image URL (<code className="font-mono">.jpg</code>, <code className="font-mono">.png</code>, <code className="font-mono">.webp</code>) and an overlaid caption in Story Builder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <figure className="relative w-full h-full overflow-hidden bg-slate-950 select-none">
      <img
        src={imgSrc}
        alt={altText}
        className={`w-full h-full ${imageFit} block`}
      />

      {/* Subtle bottom gradient scrim to ensure caption legibility over bright photography */}
      {hasOverlay && !isLightCard && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
        />
      )}

      {hasOverlay && (
        <figcaption
          className={`absolute z-10 max-w-md w-[calc(100%-2rem)] sm:w-auto rounded-xl px-4 py-3.5 shadow-2xl transition-all ${
            POSITION_CLASSES[positionKey]
          } ${
            isLightCard
              ? 'bg-white border-2 border-slate-300 text-slate-900'
              : 'bg-slate-950/88 border border-white/20 text-white backdrop-blur-md'
          }`}
        >
          {overlayTitle && (
            <h3
              className={`text-sm sm:text-base font-bold tracking-tight leading-snug mb-1 ${
                isLightCard ? 'text-slate-950' : 'text-white'
              }`}
            >
              {overlayTitle}
            </h3>
          )}
          {captionText && (
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                isLightCard ? 'text-slate-800' : 'text-slate-100'
              }`}
            >
              {captionText}
            </p>
          )}
          {creditText && (
            <p
              className={`mt-1.5 text-[11px] font-mono ${
                isLightCard ? 'text-slate-600' : 'text-teal-300'
              }`}
            >
              {creditText}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
