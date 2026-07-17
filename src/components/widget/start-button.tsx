import { Loader2, Square } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useShuffle } from "@/context/shuffle-provider";

export const StartButton = () => {
  const { active, loading, start, stop } = useShuffle();

  return (
    <Button
      variant={active ? "secondary" : "default"}
      className="w-full"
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
        "True Shuffle"
      )}
    </Button>
  );
};
