import { useState, useEffect, useRef } from 'react';

/**
 * Returns the current time as a Date that updates on the given interval.
 * The interval is started lazily and cleaned up on unmount or when
 * `refreshMs` changes.
 *
 * @param refreshMs - How often to refresh in milliseconds. Must be >= 1000.
 * @param enabled - When false, returns a stable Date and doesn't start a timer.
 */
export function useCurrentTime(refreshMs: number, enabled: boolean): Date {
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Tick immediately when enabled / refreshMs changes
    setCurrentTime(new Date());

    const safeMs = Math.max(1000, refreshMs);
    intervalRef.current = setInterval(() => {
      setCurrentTime(new Date());
    }, safeMs);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [refreshMs, enabled]);

  return currentTime;
}
