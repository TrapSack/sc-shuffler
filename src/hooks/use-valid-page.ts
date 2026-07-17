import { useEffect, useState } from "react";

import { isValidPage } from "@/lib/page";

/**
 * Tracks whether the current SoundCloud SPA route is a page where shuffling
 * makes sense, re-evaluating on client-side navigations (URL changes).
 */
export const useValidPage = (): boolean => {
  const [valid, setValid] = useState(() => isValidPage());

  useEffect(() => {
    let lastUrl = location.href;
    const check = () => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        setValid(isValidPage());
      }
    };
    const observer = new MutationObserver(check);
    observer.observe(document, { subtree: true, childList: true });
    return () => observer.disconnect();
  }, []);

  return valid;
};
