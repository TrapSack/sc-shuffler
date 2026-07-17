import { Minus, Plus, Shuffle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface HeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  handleProps: { onMouseDown: (e: React.MouseEvent) => void };
  active?: boolean;
}

export const Header = ({
  collapsed,
  onToggleCollapse,
  handleProps,
  active,
}: HeaderProps) => {
  return (
    <div
      className="flex cursor-move items-center justify-between px-3.5 py-2.5"
      {...handleProps}
    >
      <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase select-none">
        <span className="bg-primary/15 text-primary flex size-5 items-center justify-center rounded-md">
          <Shuffle className="size-3" />
        </span>
        <span className="text-foreground/80">SC Shuffler</span>
        {active && (
          <span className="relative ml-0.5 flex size-1.5">
            <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-75" />
            <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
          </span>
        )}
      </span>
      <Button
        variant="ghost"
        size="icon-sm"
        className="size-6"
        onClick={onToggleCollapse}
        onMouseDown={(e) => e.stopPropagation()}
        aria-label={collapsed ? "expand" : "collapse"}
      >
        {collapsed ? <Plus /> : <Minus />}
      </Button>
    </div>
  );
};
