import { SELECTORS } from "./selectors";
import { getMeta } from "./dom";
import type { TrackRef } from "./types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Force SoundCloud's lazily-loaded track list fully into the DOM by repeatedly
 * scrolling to the bottom until the item count stabilizes, then return each
 * track as a live element + parsed metadata.
 */
export const loadTracks = async (): Promise<TrackRef[]> => {
  const sel = SELECTORS.trackItem;

  // Wait for the list to appear (up to ~10s).
  for (let i = 0; i < 20; i++) {
    if (document.querySelectorAll(sel).length > 0) break;
    await wait(500);
  }

  let last = 0;
  let stable = 0;
  let iters = 0;
  while (stable < 2 && iters < 60) {
    window.scrollTo(0, document.body.scrollHeight);
    await wait(900);
    const n = document.querySelectorAll(sel).length;
    if (n === last) {
      stable++;
    } else {
      stable = 0;
      last = n;
    }
    iters++;
  }
  window.scrollTo(0, 0);

  const els = [...document.querySelectorAll<HTMLElement>(sel)];
  return els.map((el) => ({ el, meta: getMeta(el) }));
};
