import type { ReactNode } from "react";

import { HostProvider } from "@/context/host-provider";
import { ShuffleProvider, useShuffle } from "@/context/shuffle-provider";
import { PlaybackProvider } from "@/context/playback-provider";
import { useValidPage } from "@/hooks/use-valid-page";
import { Widget } from "@/components/widget/widget";

const WidgetGate = ({ alwaysShow }: { alwaysShow: boolean }) => {
  const valid = useValidPage();
  const { active } = useShuffle();
  // Keep the widget mounted while shuffling (even off a track list page) so
  // playback keeps advancing; otherwise only show it where it's useful.
  if (!alwaysShow && !valid && !active) return null;
  return <Widget />;
};

/** Root of the widget: wires all providers around the gated widget. */
export const App = ({
  host,
  alwaysShow = false,
}: {
  host: HTMLElement | null;
  alwaysShow?: boolean;
}): ReactNode => {
  return (
    <HostProvider host={host}>
      <ShuffleProvider>
        <PlaybackProvider>
          <WidgetGate alwaysShow={alwaysShow} />
        </PlaybackProvider>
      </ShuffleProvider>
    </HostProvider>
  );
};
