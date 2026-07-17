import { Music } from "lucide-react";

import { useShuffle } from "@/context/shuffle-provider";

export const NowPlaying = () => {
  const { currentMeta, nextMeta, pos, queue } = useShuffle();

  return (
    <div className="flex items-center gap-3 px-3 pb-2">
      <div className="bg-secondary flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-md">
        {currentMeta?.artwork ? (
          <img
            src={currentMeta.artwork}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <Music className="text-muted-foreground size-5 opacity-40" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-foreground">
          {currentMeta?.title ?? "—"}
        </div>
        <div className="text-muted-foreground truncate text-xs">
          {currentMeta?.artist ?? "—"}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-muted-foreground/70 shrink-0 text-[10px]">
            {queue.length ? `${pos + 1} / ${queue.length}` : "—"}
          </span>
          <span className="text-muted-foreground/70 min-w-0 truncate text-right text-[10px]">
            {nextMeta ? `next: ${nextMeta.title}` : "—"}
          </span>
        </div>
      </div>
    </div>
  );
};
