import { Slider } from "@/components/ui/slider";
import { usePlayback } from "@/context/playback-provider";

export const ProgressBar = () => {
  const { progress, seek } = usePlayback();

  return (
    <div className="px-3 pb-3">
      <Slider
        value={[Math.round(progress * 1000)]}
        min={0}
        max={1000}
        step={1}
        onValueChange={([v]) => seek(v / 1000)}
      />
    </div>
  );
};
