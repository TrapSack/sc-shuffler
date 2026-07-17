import { SELECTORS } from "./selectors";
import { pause, playerTitle } from "./dom";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Start playback of a track by clicking its play button (falling back to the
 * title link), then confirm playback actually started by polling the player
 * title until it changes. Returns true if the title changed (a new track began).
 */
export const playElement = async (el: HTMLElement): Promise<boolean> => {
  pause();
  el.scrollIntoView({ block: "center", behavior: "smooth" });
  el.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
  await wait(80);

  const btn = el.querySelector<HTMLElement>(SELECTORS.trackPlayBtn);
  if (btn) {
    btn.click();
  } else {
    el.querySelector<HTMLElement>(SELECTORS.trackTitle)?.click();
  }

  const prev = playerTitle();
  for (let i = 0; i < 15; i++) {
    await wait(150);
    const t = playerTitle();
    if (t && t !== prev) return true;
  }
  return false;
};
