import { Minus, Plus, Shuffle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface HeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  handleProps: { onMouseDown: (e: React.MouseEvent) => void };
}

export const Header = ({
  collapsed,
  onToggleCollapse,
  handleProps,
}: HeaderProps) => {
  return (
    <div
      className="flex cursor-move items-center justify-between px-3 py-2"
      {...handleProps}
    >
      <span className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase select-none">
        <Shuffle className="size-3" />
        True Shuffle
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
