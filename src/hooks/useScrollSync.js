import { useCallback, useEffect, useRef } from 'react';

/**
 * Scroll-sync hook for scrollytelling beat cards inside the narrative rail.
 * Tracks which beat card crosses the reading anchor line inside the rail container
 * and triggers beat transitions smoothly across folio, split, and overlay layouts.
 */
export function useScrollSync({
  containerRef,
  beatIds,
  activeBeatId,
  enabled = true,
  layoutKey = '',
  onSelectBeat,
}) {
  const cardRefs = useRef(new Map());
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);
  const rafRef = useRef(null);
  const activeBeatIdRef = useRef(activeBeatId);
  const onSelectBeatRef = useRef(onSelectBeat);

  activeBeatIdRef.current = activeBeatId;
  onSelectBeatRef.current = onSelectBeat;

  const registerCardRef = useCallback(
    (beatId) => (el) => {
      if (el) {
        cardRefs.current.set(beatId, el);
      } else {
        cardRefs.current.delete(beatId);
      }
    },
    []
  );

  const scrollToBeat = useCallback((beatId) => {
    const el = cardRefs.current.get(beatId);
    if (!el) return;
    programmaticScrollRef.current = true;
    clearTimeout(scrollTimerRef.current);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    scrollTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 650);
  }, []);

  useEffect(() => {
    if (!enabled || !beatIds.length) return undefined;
    const root = containerRef?.current || null;
    if (!root) return undefined;

    const pickActiveBeat = () => {
      if (programmaticScrollRef.current) return;

      const rootRect = root.getBoundingClientRect();
      if (!rootRect.height) return;

      // Edge snap at very top or very bottom of the rail
      if (root.scrollTop <= 4) {
        const firstId = beatIds[0];
        if (firstId && firstId !== activeBeatIdRef.current) {
          onSelectBeatRef.current?.(firstId);
        }
        return;
      }
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 4) {
        const lastId = beatIds[beatIds.length - 1];
        if (lastId && lastId !== activeBeatIdRef.current) {
          onSelectBeatRef.current?.(lastId);
        }
        return;
      }

      // Reading anchor line in the upper quarter so transitions wait until
      // the next card rises well into view rather than firing prematurely.
      const anchorY = rootRect.top + rootRect.height * 0.22;
      const triggerCutoffY = rootRect.top + rootRect.height * 0.52;
      let bestId = null;
      let bestDistance = Infinity;

      for (const id of beatIds) {
        const el = cardRefs.current.get(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();

        // Skip cards completely outside the visible container
        if (rect.bottom < rootRect.top || rect.top > rootRect.bottom) continue;

        // If the card spans the upper reading anchor line, it wins immediately
        if (rect.top <= anchorY && rect.bottom >= anchorY) {
          bestId = id;
          break;
        }

        // Don't switch early to cards that are still low in the viewport
        if (rect.top > triggerCutoffY) continue;

        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - anchorY);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestId = id;
        }
      }

      if (bestId && bestId !== activeBeatIdRef.current) {
        onSelectBeatRef.current?.(bestId);
      }
    };

    const handleScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        pickActiveBeat();
      });
    };

    root.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      root.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      clearTimeout(scrollTimerRef.current);
    };
  }, [enabled, containerRef, beatIds.join('|'), layoutKey]);

  return { registerCardRef, scrollToBeat };
}
