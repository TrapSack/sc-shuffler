import { useEffect, useRef, useState } from "react";

import {
  paused as isPausedNow,
  progress as progressNow,
} from "@/services/soundcloud/dom";

const WORKER_SRC = `
  let t = null;
  self.onmessage = e => {
    if (e.data === 'start') { clearInterval(t); t = setInterval(() => self.postMessage(0), 300); }
    else                    { clearInterval(t); t = null; }
  };
`;

const makeWorker = (): Worker | null => {
  try {
    const url = URL.createObjectURL(
      new Blob([WORKER_SRC], { type: "application/javascript" }),
    );
    const w = new Worker(url);
    URL.revokeObjectURL(url);
    return w;
  } catch {
    return null;
  }
};

interface WatcherResult {
  isPaused: boolean;
  progress: number;
}

/**
 * Polls SoundCloud's player ~every 300ms via a Web Worker (which is not
 * throttled in background tabs) to keep `isPaused`/`progress` in sync and to
 * auto-advance to the next track when the current one finishes.
 */
export const usePlaybackWatcher = (
  active: boolean,
  onEnded: () => void,
): WatcherResult => {
  const [isPaused, setIsPaused] = useState(true);
  const [progress, setProgress] = useState(0);

  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const nearEndRef = useRef(false);
  const lastProgressRef = useRef(0);

  useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }

    let cancelled = false;

    const tick = async () => {
      if (cancelled) return;
      const p = progressNow();
      setIsPaused(isPausedNow());
      setProgress(p);

      if (p >= 0.99 && !nearEndRef.current && !isPausedNow()) {
        nearEndRef.current = true;
        onEndedRef.current();
        // Wait for the DOM progress to reset so a stale p>=0.99 can't retrigger.
        for (let i = 0; i < 10; i++) {
          await new Promise((r) => setTimeout(r, 100));
          if (progressNow() < 0.1) break;
        }
        nearEndRef.current = false;
      }

      if (lastProgressRef.current > 0.5 && p < 0.1) nearEndRef.current = false;
      lastProgressRef.current = p;
    };

    const worker = makeWorker();
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (worker) {
      worker.onmessage = tick;
      worker.postMessage("start");
    } else {
      intervalId = setInterval(tick, 300);
    }

    return () => {
      cancelled = true;
      if (worker) {
        worker.postMessage("stop");
        worker.terminate();
      }
      if (intervalId) clearInterval(intervalId);
    };
  }, [active]);

  return { isPaused, progress };
};
