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
      className="fixed bottom-20 left-5 z-99994 w-70 gap-0 overflow-hidden select-none"
      style={style}
    >
      <Header
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        handleProps={handleProps}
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
