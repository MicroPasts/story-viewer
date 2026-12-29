import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Shared clipboard copy hook with automatic feedback reset and unmount cleanup.
 */
export function useCopyFeedback(resetMs = 1800) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text) => {
      if (text === undefined || text === null) return false;
      try {
        await navigator.clipboard.writeText(String(text));
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, resetMs);
        return true;
      } catch {
        return false;
      }
    },
    [resetMs]
  );

  return { copied, copy };
}
