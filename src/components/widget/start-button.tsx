import { Loader2, Shuffle, Square } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useShuffle } from "@/context/shuffle-provider";

/** Vibrant multicolor sweep reused for both the border ring and its glow. */
const RAINBOW =
  "conic-gradient(from 180deg, #ff5500, #ff2d95, #a855f7, #3b82f6, #22d3ee, #ff5500)";

export const StartButton = () => {
  const { active, loading, start, stop } = useShuffle();

  return (
    <div className="relative w-full">
      {/* Neon glow: a blurred copy of the gradient sitting behind the button. */}
      <div
        aria-hidden
        className="absolute -inset-px -z-10 rounded-lg opacity-50 blur-md"
        style={{ background: RAINBOW }}
      />
      {/* Gradient border: 1.5px padded rainbow frame around the button fill. */}
      <div className="rounded-lg p-[1.5px]" style={{ background: RAINBOW }}>
        <Button
          variant={active ? "secondary" : "default"}
          className="w-full rounded-[calc(var(--radius-lg)-1.5px)] font-semibold tracking-wide"
          disabled={loading}
          onClick={() => (active ? stop() : void start())}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              loading…
            </>
          ) : active ? (
            <>
              <Square className="fill-current" />
              Stop Shuffle
            </>
          ) : (
            <>
              <Shuffle className="size-4" />
              Start Shuffle
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
