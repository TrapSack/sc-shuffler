import { useEffect } from "react";

type RGB = [number, number, number];

/** Pull a vivid, mid-brightness color out of an artwork thumbnail. */
const extractAccentColor = (imgUrl: string, cb: (rgb: RGB) => void): void => {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 12;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 12, 12);
        const data = ctx.getImageData(0, 0, 12, 12).data;
        let best: RGB | null = null;
        let bestScore = -1;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b) / 255;
          const min = Math.min(r, g, b) / 255;
          const sat = max > 0 ? (max - min) / max : 0;
          const midScore = 1 - Math.abs(max - 0.55);
          const score = sat * midScore;
          if (score > bestScore) {
            bestScore = score;
            best = [r, g, b];
          }
        }
        if (best && bestScore > 0.05) cb(best);
      } catch {
        /* ignore CORS / canvas errors */
      }
    };
    img.src = imgUrl;
  } catch {
    /* ignore */
  }
};

const DEFAULT_ACCENT = "#ff5500";

/**
 * Derives an accent color from the given artwork URL and writes it to the
 * `--tss-accent` custom property on `host` (the shadow root host element), so
 * every shadcn `primary`/`ring` utility recolors with the current track.
 */
export const useAccentColor = (
  artworkUrl: string | null | undefined,
  host: HTMLElement | null,
): void => {
  useEffect(() => {
    if (!host) return;
    if (!artworkUrl) {
      host.style.setProperty("--tss-accent", DEFAULT_ACCENT);
      return;
    }
    extractAccentColor(artworkUrl, ([r, g, b]) => {
      host.style.setProperty("--tss-accent", `rgb(${r} ${g} ${b})`);
    });
  }, [artworkUrl, host]);
};
