import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useShuffle } from "@/context/shuffle-provider";
import { usePlayback } from "@/context/playback-provider";

export const TransportControls = () => {
  const { next, prev } = useShuffle();
  const { isPaused, togglePlay } = usePlayback();

  return (
    <div className="flex items-center justify-center gap-2.5 px-3 pb-3">
      <Button variant="secondary" size="icon-sm" onClick={() => void prev()}>
        <SkipBack className="fill-current" />
      </Button>
      <Button size="icon-lg" onClick={togglePlay}>
        {isPaused ? (
          <Play className="fill-current" />
        ) : (
          <Pause className="fill-current" />
        )}
      </Button>
      <Button variant="secondary" size="icon-sm" onClick={() => void next()}>
        <SkipForward className="fill-current" />
      </Button>
    </div>
  );
};
