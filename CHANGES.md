# Changes — SoundCloud True Shuffle → React Extension

Converted the Vite + React 19 scaffold into a **Manifest V3 browser extension** that mounts a React shuffle widget into soundcloud.com via a **Shadow DOM**. The original userscript's vanilla `state` object, `getElementById` DOM UI, and imperative logic were replaced with **React context + hooks + components**, backed by a stateless SoundCloud DOM service layer.

Scope: **core widget** — load tracks, Fisher-Yates shuffle, play/pause/next/prev, seek, progress, now-playing card, dynamic accent color, background-tab watcher.

## Tooling

- Added **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) with the plugin wired into `vite.config.ts`.
- Added **shadcn/ui** primitives (`Button`, `Slider`, `Card`) plus deps (`clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, `tw-animate-css`, `@radix-ui/react-slot`, `@radix-ui/react-slider`).
- Configured the `@/*` → `./src/*` path alias in `tsconfig.json`, `tsconfig.app.json`, and `vite.config.ts` (removed deprecated `baseUrl`).
- Theme tokens defined on both `:root` and `:host` so styles resolve in the dev preview **and** inside the shadow root. Dark theme with a dynamic `--tss-accent` (default `#ff5500`).

## Build / Extension shell

- `manifest.json` — real MV3 content script matching `https://soundcloud.com/*` at `document_end`, injecting `content.js`.
- `vite.config.ts` — builds a single self-contained **IIFE** `content.js`; an `emitManifest` plugin copies the manifest into `dist/`. Uses `import.meta.dirname` (ESM).
- `src/content/main.tsx` — creates a host element, attaches an open **Shadow DOM**, injects the compiled Tailwind CSS (`?inline`) into it, and mounts React — isolating the widget from SoundCloud's page styles.

## Service layer (stateless SoundCloud DOM adapters)

- `src/services/soundcloud/selectors.ts` — centralized SoundCloud CSS selectors.
- `src/services/soundcloud/dom.ts` — `playerTitle`, `progress`, `currentSec`, `paused`, `pause`, `togglePlay`, `seekTo`, `getMeta`, `trackId`.
- `src/services/soundcloud/loadTracks.ts` — scroll-to-load gathering loop.
- `src/services/soundcloud/playback.ts` — `playElement()` click-simulation + title-change confirmation.
- `src/services/soundcloud/types.ts` — `TrackMeta`, `TrackRef`.

## State (context + hooks)

- `src/context/ShuffleProvider.tsx` — `useReducer` owning `tracks / queue / pos / active / loading`; exposes `start / stop / next / prev / jumpTo` and derived `currentTrack / currentMeta / nextMeta`.
- `src/context/PlaybackProvider.tsx` — exposes `isPaused / progress / togglePlay / seek`.
- `src/context/HostProvider.tsx` — provides the CSS-variable host element (shadow host / document root).
- `src/hooks/usePlaybackWatcher.ts` — Blob **Web Worker** 300ms tick (unthrottled in background tabs) that syncs player state and auto-advances at track end.
- `src/hooks/useAccentColor.ts` — extracts an accent color from the artwork and writes `--tss-accent` on the host.
- `src/hooks/useDraggable.ts` — drag the widget within the viewport via React state.
- `src/hooks/useValidPage.ts` — tracks SPA navigation to show/hide the widget.
- `src/lib/shuffle.ts` — Fisher-Yates. `src/lib/page.ts` — valid-page test. `src/lib/utils.ts` — `cn`.

## Components

- `src/components/widget/Widget.tsx` — shell (draggable, collapsible, applies accent).
- `Header.tsx`, `NowPlaying.tsx`, `TransportControls.tsx`, `ProgressBar.tsx`, `StartButton.tsx` — all state-driven (no element IDs).
- `src/components/ui/{button,slider,card}.tsx` — shadcn primitives.
- `src/App.tsx` — wires providers around a page-gated widget (`alwaysShow` for the dev preview).
- `src/main.tsx` — standalone dev-preview harness.

## Removed

- Demo `App.css` / old `index.css` contents and the demo `App.tsx` body.

## How to run

- `npm run build` → load `dist/` as an unpacked extension in Chrome; open a SoundCloud likes/playlist page.
- `npm run dev` → standalone UI preview for styling.

## Notes

- `npm run build` is green: `dist/content.js` + `dist/manifest.json`, Tailwind compiled and inlined.
- Lint shows only benign fast-refresh warnings (hooks + components co-located in provider files).
- Leftover demo assets in `src/assets/` are currently unused.
