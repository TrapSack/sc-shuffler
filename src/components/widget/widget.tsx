import { useRef, useState } from "react";

import { Card } from "@/components/ui/card";
import { useShuffle } from "@/context/shuffle-provider";
import { useHost } from "@/context/host-provider";
import { useAccentColor } from "@/hooks/use-accent-color";
import { useDraggable } from "@/hooks/use-draggable";
import { Header } from "./header";
import { NowPlaying } from "./now-playing";
import { ProgressBar } from "./progress-bar";
import { StartButton } from "./start-button";
import { TransportControls } from "./transport-controls";

export const Widget = () => {
  const { active, currentMeta } = useShuffle();
  const host = useHost();
  const cardRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  const { style, handleProps } = useDraggable(cardRef);
  useAccentColor(active ? currentMeta?.artwork : null, host);

  return (
    <Card
      ref={cardRef}
      className="fixed bottom-20 left-5 z-99994 w-72 gap-0 overflow-hidden rounded-2xl border-white/8 bg-card/95 shadow-[0_24px_60px_-20px_var(--tss-glow),0_10px_30px_-10px_rgba(0,0,0,0.55)] ring-1 ring-white/5 backdrop-blur-2xl select-none"
      style={style}
    >
      <div className="from-primary/0 via-primary to-primary/0 h-0.5 w-full bg-linear-to-r" />

      <Header
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        handleProps={handleProps}
        active={active}
      />

      {!collapsed && (
        <>
          {active && (
            <>
              <NowPlaying />
              <ProgressBar />
              <TransportControls />
              <div className="bg-border mx-3 h-px" />
            </>
          )}
          <div className="p-3">
            <StartButton />
          </div>
        </>
      )}
    </Card>
  );
};
