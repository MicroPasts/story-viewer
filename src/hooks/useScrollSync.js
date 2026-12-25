import { useEffect, useRef } from 'react';

/**
 * IntersectionObserver hook for scrollytelling beat cards inside the narrative rail.
 * Only triggers beat transitions when mode === 'guided' and programmatic scrolling is idle.
 */
export function useScrollSync({
  containerRef,
  beatIds,
  activeBeatId,
  enabled = true,
  onSelectBeat,
}) {
  const cardRefs = useRef(new Map());
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);

  const registerCardRef = (beatId) => (el) => {
    if (el) {
      cardRefs.current.set(beatId, el);
    } else {
      cardRefs.current.delete(beatId);
    }
  };

  const scrollToBeat = (beatId) => {
    const el = cardRefs.current.get(beatId);
    if (!el) return;
    programmaticScrollRef.current = true;
    clearTimeout(scrollTimerRef.current);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    scrollTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 550);
  };

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return undefined;
    const root = containerRef?.current || null;
    if (!root) return undefined;

    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-beat-id');
          if (id) {
            ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        });

        let bestId = null;
        let bestRatio = 0.45;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestId !== activeBeatId) {
          onSelectBeat?.(bestId);
        }
      },
      {
        root,
        rootMargin: '-22% 0px -38% 0px',
        threshold: [0.25, 0.5, 0.75],
      }
    );

    beatIds.forEach((id) => {
      const el = cardRefs.current.get(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      clearTimeout(scrollTimerRef.current);
    };
  }, [enabled, containerRef, beatIds.join('|'), activeBeatId, onSelectBeat]);

  return { registerCardRef, scrollToBeat };
}
