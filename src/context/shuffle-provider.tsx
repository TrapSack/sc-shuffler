import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";

import { fisherYates } from "@/lib/shuffle";
import { loadTracks } from "@/services/soundcloud/load-tracks";
import { playElement } from "@/services/soundcloud/playback";
import { currentSec, seekTo } from "@/services/soundcloud/dom";
import type { TrackMeta, TrackRef } from "@/services/soundcloud/types";

interface ShuffleState {
  tracks: TrackRef[];
  /** Indices into `tracks`, in shuffled play order. */
  queue: number[];
  /** Current index within `queue`. */
  pos: number;
  active: boolean;
  loading: boolean;
}

type Action =
  | { type: "loading" }
  | { type: "start"; tracks: TrackRef[]; queue: number[] }
  | { type: "stop" }
  | { type: "setPos"; pos: number }
  | { type: "reshuffle"; queue: number[] };

const initialState: ShuffleState = {
  tracks: [],
  queue: [],
  pos: 0,
  active: false,
  loading: false,
};

const reducer = (state: ShuffleState, action: Action): ShuffleState => {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true };
    case "start":
      return {
        tracks: action.tracks,
        queue: action.queue,
        pos: 0,
        active: true,
        loading: false,
      };
    case "stop":
      return { ...state, active: false, loading: false };
    case "setPos":
      return { ...state, pos: action.pos };
    case "reshuffle":
      return { ...state, queue: action.queue, pos: 0 };
    default:
      return state;
  }
};

interface ShuffleContextValue extends ShuffleState {
  currentTrack: TrackRef | null;
  currentMeta: TrackMeta | null;
  nextMeta: TrackMeta | null;
  start: () => Promise<void>;
  stop: () => void;
  next: () => Promise<void>;
  prev: () => Promise<void>;
  jumpTo: (queueIndex: number) => Promise<void>;
}

const ShuffleContext = createContext<ShuffleContextValue | null>(null);

export const ShuffleProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Mirror state in a ref so the async orchestration callbacks always read the
  // latest queue/pos without being recreated on every render.
  const stateRef = useRef(state);
  stateRef.current = state;
  const busyRef = useRef(false);

  const playQueueIndex = useCallback(async (qi: number) => {
    const { tracks, queue } = stateRef.current;
    const ti = queue[qi];
    const ref = tracks[ti];
    if (!ref || !document.body.contains(ref.el)) return false;
    dispatch({ type: "setPos", pos: qi });
    return playElement(ref.el);
  }, []);

  const start = useCallback(async () => {
    if (stateRef.current.loading) return;
    dispatch({ type: "loading" });
    const tracks = await loadTracks();
    if (!tracks.length) {
      dispatch({ type: "stop" });
      return;
    }
    const queue = fisherYates([...tracks.keys()]);
    dispatch({ type: "start", tracks, queue });
    const first = tracks[queue[0]];
    if (first) await playElement(first.el);
  }, []);

  const stop = useCallback(() => {
    dispatch({ type: "stop" });
  }, []);

  const next = useCallback(async () => {
    if (busyRef.current) return;
    const { queue, pos, active } = stateRef.current;
    if (!active || !queue.length) return;
    busyRef.current = true;
    try {
      let nextPos = pos + 1;
      if (nextPos >= queue.length) {
        // Looped through everything — reshuffle and start over.
        const reshuffled = fisherYates(queue);
        dispatch({ type: "reshuffle", queue: reshuffled });
        stateRef.current = { ...stateRef.current, queue: reshuffled, pos: 0 };
        nextPos = 0;
      }
      await playQueueIndex(nextPos);
    } finally {
      busyRef.current = false;
    }
  }, [playQueueIndex]);

  const prev = useCallback(async () => {
    if (busyRef.current) return;
    const { pos, active } = stateRef.current;
    if (!active) return;
    // Restart the current track if we're more than 3s in.
    if (currentSec() > 3 || pos <= 0) {
      seekTo(0);
      return;
    }
    busyRef.current = true;
    try {
      await playQueueIndex(pos - 1);
    } finally {
      busyRef.current = false;
    }
  }, [playQueueIndex]);

  const jumpTo = useCallback(
    async (qi: number) => {
      if (busyRef.current) return;
      if (!stateRef.current.active) return;
      busyRef.current = true;
      try {
        await playQueueIndex(qi);
      } finally {
        busyRef.current = false;
      }
    },
    [playQueueIndex],
  );

  const currentTrack = state.tracks[state.queue[state.pos]] ?? null;

  const value = useMemo<ShuffleContextValue>(
    () => ({
      ...state,
      currentTrack,
      currentMeta: currentTrack?.meta ?? null,
      nextMeta: state.tracks[state.queue[state.pos + 1]]?.meta ?? null,
      start,
      stop,
      next,
      prev,
      jumpTo,
    }),
    [state, currentTrack, start, stop, next, prev, jumpTo],
  );

  return (
    <ShuffleContext.Provider value={value}>{children}</ShuffleContext.Provider>
  );
};

export const useShuffle = (): ShuffleContextValue => {
  const ctx = useContext(ShuffleContext);
  if (!ctx) throw new Error("useShuffle must be used within a ShuffleProvider");
  return ctx;
};
