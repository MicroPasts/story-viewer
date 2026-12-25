import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Optional audio cue player per beat.
 * Plays an <audio> source if provided, or falls back to a gentle Web Audio chime
 * when a curator attaches a cue without an external MP3/OGG URL.
 */
export function useAudioCue(audioCue) {
  const audioRef = useRef(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlayingAudio(false);
  }, []);

  useEffect(() => {
    stop();
  }, [audioCue?.src, audioCue?.label, stop]);

  const toggle = useCallback(() => {
    if (!audioCue) return;

    if (isPlayingAudio) {
      stop();
      return;
    }

    if (audioCue.src) {
      try {
        if (!audioRef.current || audioRef.current.src !== audioCue.src) {
          audioRef.current = new Audio(audioCue.src);
          audioRef.current.onended = () => setIsPlayingAudio(false);
          audioRef.current.onerror = () => setIsPlayingAudio(false);
        }
        audioRef.current.play().then(
          () => setIsPlayingAudio(true),
          () => setIsPlayingAudio(false)
        );
      } catch {
        setIsPlayingAudio(false);
      }
      return;
    }

    // Subtle Web Audio API curatorial chime when no external audio file is set
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
      setIsPlayingAudio(true);
      setTimeout(() => {
        setIsPlayingAudio(false);
        ctx.close().catch(() => {});
      }, 720);
    } catch {
      setIsPlayingAudio(false);
    }
  }, [audioCue, isPlayingAudio, stop]);

  useEffect(() => () => stop(), [stop]);

  return { isPlayingAudio, toggleAudio: toggle, stopAudio: stop };
}
