import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Headphones, FastForward } from 'lucide-react';
import { localize } from '../schema/storyManifest';
import { formatTime } from '../utils/viewerHelpers';

export function AudioGuideBar({ audioGuide, activeBeat, activeLang = 'en', onAutoAdvance }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);

  const src = String(activeBeat?.audioCue?.src || audioGuide?.src || '').trim();
  const label =
    localize(activeBeat?.audioCue?.label, activeLang) ||
    localize(audioGuide?.label, activeLang) ||
    localize(audioGuide?.title, activeLang) ||
    'Exhibition Audio Guide';

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [src]);

  if (!src) return null;

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || !src) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    if (audioRef.current && Number.isFinite(val)) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  return (
    <div
      part="audio-guide"
      role="region"
      aria-label="Exhibition audio guide"
      className="flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 bg-white border-t border-slate-200 text-slate-800 shrink-0"
    >
      <audio
        ref={audioRef}
        src={src || undefined}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => {
          setPlaying(false);
          if (autoAdvance && onAutoAdvance) onAutoAdvance();
        }}
      />

      <button
        type="button"
        onClick={togglePlay}
        disabled={!src}
        aria-label={playing ? 'Pause audio guide' : 'Play audio guide'}
        className="w-8 h-8 rounded-full bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
      </button>

      <div className="flex items-center gap-2 min-w-0 shrink-0 max-w-[180px] sm:max-w-[240px]">
        <Headphones className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold truncate" title={label}>
          {label}
        </span>
      </div>

      <div className="flex-1 flex items-center gap-2 min-w-[100px]">
        <span className="text-[11px] font-mono text-slate-500 w-9 text-right">
          {formatTime(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.5}
          value={currentTime}
          disabled={!src || !duration}
          onChange={handleSeek}
          aria-label="Audio guide progress"
          className="flex-1 accent-teal-700 h-1.5 cursor-pointer disabled:cursor-not-allowed"
        />
        <span className="text-[11px] font-mono text-slate-500 w-9">
          {formatTime(duration)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setAutoAdvance((v) => !v)}
        aria-pressed={autoAdvance}
        title="Automatically advance to the next plate when audio finishes"
        className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
          autoAdvance
            ? 'bg-teal-50 border-teal-600 text-teal-800'
            : 'border-slate-200 text-slate-600 hover:bg-slate-100'
        }`}
      >
        <FastForward className="w-3 h-3" aria-hidden="true" />
        <span>Auto-advance</span>
      </button>
    </div>
  );
}
