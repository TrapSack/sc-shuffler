import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import { usePlaybackWatcher } from "@/hooks/use-playback-watcher";
import { togglePlay as togglePlayDom, seekTo } from "@/services/soundcloud/dom";
import { useShuffle } from "./shuffle-provider";

interface PlaybackContextValue {
  isPaused: boolean;
  progress: number;
  togglePlay: () => void;
  seek: (ratio: number) => void;
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null);

export const PlaybackProvider = ({ children }: { children: ReactNode }) => {
  const { active, next } = useShuffle();

  const { isPaused, progress } = usePlaybackWatcher(active, () => {
    void next();
  });

  const togglePlay = useCallback(() => togglePlayDom(), []);
  const seek = useCallback((ratio: number) => seekTo(ratio), []);

  const value = useMemo<PlaybackContextValue>(
    () => ({ isPaused, progress, togglePlay, seek }),
    [isPaused, progress, togglePlay, seek],
  );

  return (
    <PlaybackContext.Provider value={value}>
      {children}
    </PlaybackContext.Provider>
  );
};

export const usePlayback = (): PlaybackContextValue => {
  const ctx = useContext(PlaybackContext);
  if (!ctx)
    throw new Error("usePlayback must be used within a PlaybackProvider");
  return ctx;
};
