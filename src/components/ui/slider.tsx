import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

const Slider = ({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) => {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max],
  );

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="bg-muted/60 relative grow overflow-hidden rounded-full h-1.5"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="from-primary/70 to-primary absolute h-full bg-linear-to-r"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="border-background bg-primary ring-ring/50 block size-3.5 shrink-0 rounded-full border-2 shadow-[0_0_10px_var(--tss-glow)] transition-transform hover:scale-125 hover:ring-4 focus-visible:scale-125 focus-visible:ring-4 focus-visible:outline-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
};

export { Slider };
