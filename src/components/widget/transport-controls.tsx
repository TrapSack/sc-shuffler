import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useShuffle } from "@/context/shuffle-provider";
import { usePlayback } from "@/context/playback-provider";

export const TransportControls = () => {
  const { next, prev } = useShuffle();
  const { isPaused, togglePlay } = usePlayback();

  return (
    <div className="flex items-center justify-center gap-3 px-3.5 pb-3.5">
      <Button
        variant="secondary"
        size="icon-sm"
        className="rounded-full"
        onClick={() => void prev()}
      >
        <SkipBack className="fill-current" />
      </Button>
      <Button
        size="icon-lg"
        className="transition-transform hover:scale-105"
        onClick={togglePlay}
      >
        {isPaused ? (
          <Play className="ml-0.5 fill-current" />
        ) : (
          <Pause className="fill-current" />
        )}
      </Button>
      <Button
        variant="secondary"
        size="icon-sm"
        className="rounded-full"
        onClick={() => void next()}
      >
        <SkipForward className="fill-current" />
      </Button>
    </div>
  );
};
