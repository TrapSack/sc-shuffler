import { createContext, useContext, type ReactNode } from "react";

/**
 * The element that carries the widget's CSS custom properties. In the extension
 * this is the shadow root host; in the dev preview it's the document root.
 */
const HostContext = createContext<HTMLElement | null>(null);

export const HostProvider = ({
  host,
  children,
}: {
  host: HTMLElement | null;
  children: ReactNode;
}) => {
  return <HostContext.Provider value={host}>{children}</HostContext.Provider>;
};

export const useHost = (): HTMLElement | null => {
  return useContext(HostContext);
};
