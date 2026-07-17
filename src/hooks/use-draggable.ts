import { useCallback, useRef, useState, type CSSProperties } from "react";

interface Draggable {
  /** Absolute position once dragged, else null (use default CSS position). */
  style: CSSProperties;
  /** Spread onto the drag handle element (e.g. the widget header). */
  handleProps: { onMouseDown: (e: React.MouseEvent) => void };
}

/**
 * Makes an element draggable by a handle, keeping it within the viewport.
 * Position is held in React state rather than mutating the DOM directly.
 */
export const useDraggable = (
  containerRef: React.RefObject<HTMLElement | null>,
): Draggable => {
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const originRef = useRef({ x: 0, y: 0, left: 0, top: 0 });

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      originRef.current = {
        x: e.clientX,
        y: e.clientY,
        left: rect.left,
        top: rect.top,
      };

      const onMove = (ev: MouseEvent) => {
        const { x, y, left, top } = originRef.current;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        setPos({
          left: Math.max(
            0,
            Math.min(window.innerWidth - w, left + (ev.clientX - x)),
          ),
          top: Math.max(
            0,
            Math.min(window.innerHeight - h, top + (ev.clientY - y)),
          ),
        });
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [containerRef],
  );

  const style: CSSProperties = pos
    ? { left: pos.left, top: pos.top, right: "auto", bottom: "auto" }
    : {};

  return { style, handleProps: { onMouseDown } };
};
