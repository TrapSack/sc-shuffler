import { Music } from "lucide-react";

import { useShuffle } from "@/context/shuffle-provider";

export const NowPlaying = () => {
  const { currentMeta, nextMeta, pos, queue } = useShuffle();

  return (
    <div className="flex items-center gap-3 px-3.5 pb-3">
      <div className="relative shrink-0">
        <div className="from-primary/50 absolute -inset-0.5 rounded-2xl bg-linear-to-br to-transparent opacity-70 blur-[6px]" />
        <div className="bg-secondary ring-border/80 relative flex size-16 items-center justify-center overflow-hidden rounded-2xl shadow-lg ring-1">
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
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-foreground truncate text-[13.5px] font-semibold">
          {currentMeta?.title ?? "—"}
        </div>
        <div className="text-muted-foreground truncate text-xs">
          {currentMeta?.artist ?? "—"}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="bg-primary/10 text-primary shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums">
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
