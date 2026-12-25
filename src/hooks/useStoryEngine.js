import { useCallback, useEffect, useMemo, useState } from 'react';
import { flattenBeats, normalizeStoryManifest, normalizeViewState } from '../schema/storyManifest';

function readHashBeatId() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  const match = hash.match(/beat=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

function writeHashBeatId(beatId) {
  if (typeof window === 'undefined' || !beatId) return;
  try {
    const nextHash = `#beat=${encodeURIComponent(beatId)}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  } catch {
    // Ignore history errors in restricted frames
  }
}

export function useStoryEngine({
  src,
  storyData,
  initialBeat,
  initialMode = 'guided',
  syncHash = true,
  onStoryLoaded,
  onBeatChange,
  onModeChange,
  onStoryError,
}) {
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [mode, setModeState] = useState(initialMode === 'freeform' ? 'freeform' : 'guided');
  const [isPlaying, setIsPlaying] = useState(false);
  const [liveViewState, setLiveViewState] = useState({});

  const beats = useMemo(() => flattenBeats(story), [story]);
  const activeBeat = beats[activeBeatIndex] || null;

  // Load story from storyData prop or src URL
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setError(null);

      if (storyData) {
        try {
          const parsed = typeof storyData === 'string' ? JSON.parse(storyData) : storyData;
          const normalized = normalizeStoryManifest(parsed);
          if (cancelled) return;
          setStory(normalized);
          onStoryLoaded?.({ story: normalized, beatCount: flattenBeats(normalized).length });
        } catch (err) {
          if (cancelled) return;
          const message = err?.message || 'Failed to parse storyData.';
          setError(message);
          onStoryError?.({ message });
        }
        return;
      }

      if (!src) {
        setStory(null);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(src);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} while loading story manifest from ${src}`);
        }
        const json = await response.json();
        const normalized = normalizeStoryManifest(json);
        if (cancelled) return;
        setStory(normalized);
        onStoryLoaded?.({ story: normalized, beatCount: flattenBeats(normalized).length });
      } catch (err) {
        if (cancelled) return;
        const message = err?.message || 'Failed to load story manifest.';
        setError(message);
        onStoryError?.({ message });
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [src, storyData]);

  // Resolve initial beat (hash > initialBeat prop > 0) whenever story changes
  useEffect(() => {
    if (!beats.length) return;
    const hashBeat = syncHash ? readHashBeatId() : null;
    const target = hashBeat ?? initialBeat;

    let resolvedIndex = 0;
    if (target !== undefined && target !== null && target !== '') {
      const byId = beats.findIndex((b) => b.id === String(target));
      if (byId >= 0) {
        resolvedIndex = byId;
      } else {
        const numeric = Number(target);
        if (Number.isInteger(numeric) && numeric >= 0 && numeric < beats.length) {
          resolvedIndex = numeric;
        }
      }
    }

    setActiveBeatIndex(resolvedIndex);
    setLiveViewState(normalizeViewState(beats[resolvedIndex]?.viewState || {}));
  }, [story, initialBeat, syncHash]);

  // Listen to browser hashchange when syncHash is enabled
  useEffect(() => {
    if (!syncHash || !beats.length) return undefined;
    const onHashChange = () => {
      const hashBeat = readHashBeatId();
      if (!hashBeat) return;
      const idx = beats.findIndex((b) => b.id === hashBeat);
      if (idx >= 0 && idx !== activeBeatIndex) {
        setActiveBeatIndex(idx);
        setLiveViewState(normalizeViewState(beats[idx]?.viewState || {}));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [syncHash, beats, activeBeatIndex]);

  const goToBeat = useCallback(
    (indexOrId, { snapToGuided = false } = {}) => {
      if (!beats.length) return;
      let nextIdx = activeBeatIndex;
      if (typeof indexOrId === 'number') {
        nextIdx = Math.max(0, Math.min(beats.length - 1, indexOrId));
      } else if (typeof indexOrId === 'string') {
        const found = beats.findIndex((b) => b.id === indexOrId);
        if (found >= 0) nextIdx = found;
      }

      const targetBeat = beats[nextIdx];
      if (!targetBeat) return;

      setActiveBeatIndex(nextIdx);
      setLiveViewState(normalizeViewState(targetBeat.viewState || {}));
      if (syncHash) {
        writeHashBeatId(targetBeat.id);
      }
      if (snapToGuided && mode !== 'guided') {
        setModeState('guided');
        onModeChange?.({ mode: 'guided', reason: 'return-to-narrative' });
      }
      onBeatChange?.({
        beat: targetBeat,
        index: nextIdx,
        total: beats.length,
        chapterId: targetBeat.chapterId,
      });
    },
    [beats, activeBeatIndex, syncHash, mode, onBeatChange, onModeChange]
  );

  const nextBeat = useCallback(() => {
    if (activeBeatIndex < beats.length - 1) {
      goToBeat(activeBeatIndex + 1);
    } else {
      setIsPlaying(false);
    }
  }, [activeBeatIndex, beats.length, goToBeat]);

  const prevBeat = useCallback(() => {
    if (activeBeatIndex > 0) {
      goToBeat(activeBeatIndex - 1);
    }
  }, [activeBeatIndex, goToBeat]);

  const setMode = useCallback(
    (nextMode, reason = 'user') => {
      const resolved = nextMode === 'freeform' ? 'freeform' : 'guided';
      if (resolved === mode) return;
      setModeState(resolved);
      if (resolved === 'freeform') {
        setIsPlaying(false);
      }
      onModeChange?.({ mode: resolved, reason });
    },
    [mode, onModeChange]
  );

  const returnToNarrative = useCallback(() => {
    if (!activeBeat) return;
    setLiveViewState(normalizeViewState(activeBeat.viewState || {}));
    setModeState('guided');
    onModeChange?.({ mode: 'guided', reason: 'return-to-narrative' });
  }, [activeBeat, onModeChange]);

  const handleStageInteraction = useCallback(
    (partialViewState) => {
      if (partialViewState && typeof partialViewState === 'object') {
        setLiveViewState((prev) => normalizeViewState({ ...prev, ...partialViewState }));
      }
      if (mode === 'guided') {
        setModeState('freeform');
        setIsPlaying(false);
        onModeChange?.({ mode: 'freeform', reason: 'stage-interaction' });
      }
    },
    [mode, onModeChange]
  );

  // Optional autoplay tour timer
  useEffect(() => {
    if (!isPlaying || mode !== 'guided' || !activeBeat) return undefined;
    const delay = activeBeat.durationMs || 8000;
    const timer = setTimeout(() => {
      if (activeBeatIndex < beats.length - 1) {
        goToBeat(activeBeatIndex + 1);
      } else {
        setIsPlaying(false);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, mode, activeBeat, activeBeatIndex, beats.length, goToBeat]);

  return {
    story,
    beats,
    activeBeat,
    activeBeatIndex,
    loading,
    error,
    mode,
    isPlaying,
    liveViewState,
    setLiveViewState,
    setIsPlaying,
    setMode,
    goToBeat,
    nextBeat,
    prevBeat,
    returnToNarrative,
    handleStageInteraction,
  };
}
