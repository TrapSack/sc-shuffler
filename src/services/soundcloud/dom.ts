import { SELECTORS } from "./selectors";
import type { TrackMeta } from "./types";

/** Read the title of the track currently loaded in SoundCloud's player. */
export const playerTitle = (): string => {
  for (const s of SELECTORS.playerTitle) {
    const el = document.querySelector(s);
    if (!el) continue;
    const raw = el.getAttribute("title") || el.textContent || "";
    const t = raw.trim().replace(/^current\s+track:\s*/i, "");
    if (t) return t;
  }
  return "";
};

/** Parse MM:SS or H:MM:SS text into seconds. */
const toSec = (el: Element | null): number => {
  if (!el) return 0;
  const m = (el.textContent ?? "").match(/(?:(\d+):)?(\d{1,2}):(\d{2})\s*$/);
  return m ? (+m[1] || 0) * 3600 + +m[2] * 60 + +m[3] : 0;
};

/**
 * SoundCloud's own progress bar is authoritative. Read its aria values, else
 * the handle offset, as a 0..1 ratio. Null if unknown.
 */
const nativeProgress = (): number | null => {
  const bar = document.querySelector(SELECTORS.progressBar);
  if (bar) {
    const now = parseFloat(bar.getAttribute("aria-valuenow") ?? "");
    const max = parseFloat(bar.getAttribute("aria-valuemax") ?? "");
    if (isFinite(now) && isFinite(max) && max > 0)
      return Math.min(1, Math.max(0, now / max));
  }
  const handle = document.querySelector<HTMLElement>(SELECTORS.progressHandle);
  const left = handle ? parseFloat(handle.style.left) : NaN;
  if (isFinite(left)) return Math.min(1, Math.max(0, left / 100));
  return null;
};

/** Current playback position as a 0..1 ratio. */
export const progress = (): number => {
  const np = nativeProgress();
  if (np !== null) return np;
  const passed = toSec(document.querySelector(SELECTORS.timePassed));
  const remaining = toSec(document.querySelector(SELECTORS.duration));
  const total = passed + remaining;
  return total ? Math.min(1, passed / total) : 0;
};

/** Current playback position in seconds. */
export const currentSec = (): number => {
  return toSec(document.querySelector(SELECTORS.timePassed));
};

/** Whether the player is currently paused. */
export const paused = (): boolean => {
  const btn = document.querySelector<HTMLElement>(SELECTORS.playBtn);
  if (!btn) return false;
  const label = (btn.getAttribute("aria-label") || "").toLowerCase();
  return (
    label.startsWith("play") ||
    (btn.title || "").toLowerCase().startsWith("play")
  );
};

export const pause = (): void => {
  const b = document.querySelector<HTMLElement>(SELECTORS.playBtn);
  if (b && !paused()) b.click();
};

export const togglePlay = (): void => {
  document.querySelector<HTMLElement>(SELECTORS.playBtn)?.click();
};

/** Seek the player to a 0..1 ratio by simulating a click on the timeline. */
export const seekTo = (ratio: number): void => {
  ratio = Math.max(0, Math.min(1, ratio));
  const bar = document.querySelector<HTMLElement>(SELECTORS.progressWrapper);
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const x = rect.left + rect.width * ratio;
  const y = rect.top + rect.height / 2;
  const opts = { bubbles: true, cancelable: true, clientX: x, clientY: y };
  bar.dispatchEvent(new MouseEvent("mousedown", opts));
  bar.dispatchEvent(new MouseEvent("mousemove", opts));
  bar.dispatchEvent(new MouseEvent("mouseup", opts));
};

const artwork = (el: HTMLElement): string | null => {
  const span = el.querySelector<HTMLElement>(SELECTORS.artworkSpan);
  if (span?.style.backgroundImage) {
    const m = span.style.backgroundImage.match(
      /url\(["']?(https?:[^"')]+)["']?\)/,
    );
    if (m) return m[1].replace(/-t\d+x\d+/, "-t200x200");
  }
  const img = el.querySelector<HTMLImageElement>(SELECTORS.artworkImg);
  if (img?.src) return img.src.replace(/-t\d+x\d+/, "-t200x200");
  return null;
};

const getLink = (el: HTMLElement): string | null => {
  const a = el.querySelector(SELECTORS.trackLink);
  if (!a) return null;
  const href = a.getAttribute("href");
  if (!href) return null;
  return href.startsWith("http") ? href : "https://soundcloud.com" + href;
};

/** Parse a track list item element into metadata. */
export const getMeta = (el: HTMLElement): TrackMeta => {
  return {
    title: el.querySelector(SELECTORS.trackTitle)?.textContent?.trim() || "—",
    artist: el.querySelector(SELECTORS.trackArtist)?.textContent?.trim() || "—",
    artwork: artwork(el),
    link: getLink(el),
  };
};

/** Stable identity for a track (link preferred, else title|||artist). */
export const trackId = (m: TrackMeta | null | undefined): string | null => {
  if (!m) return null;
  if (m.link) return m.link;
  const { title: t, artist: a } = m;
  if ((t && t !== "—") || (a && a !== "—")) return `${t}|||${a}`;
  return null;
};
