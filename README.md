# SC Shuffler

SoundCloud's built-in shuffle is a lie: it only randomizes the handful of tracks it has lazily loaded onto the page, so on any decently sized playlist or likes list, most of your tracks never get a chance to play. **SC Shuffler** fixes that. It force-loads the *entire* list first, then shuffles every single track with a true Fisher-Yates algorithm — no favorites, no "first page bias," just genuinely random playback across your whole library.

It's a browser extension that mounts a small floating widget directly on soundcloud.com (inside an isolated Shadow DOM, so it never clashes with SoundCloud's own styles) and drives playback for you: play/pause, skip, seek, and a now-playing card with dynamic artwork-based accent color — all backed by React state instead of scraping the DOM by hand.

## Why it's better than the old shuffle

| | SoundCloud's shuffle | SC Shuffler |
|---|---|---|
| Scope | Only tracks already loaded in the DOM | Scrolls and loads the **entire** list before shuffling |
| Randomness | Biased toward the first page | True Fisher-Yates shuffle across all tracks |
| Background tabs | Can stall when the tab isn't focused | Web Worker-driven watcher keeps advancing even in background tabs |
| UI | None — just an icon toggle | Draggable widget with transport controls, seek bar, and now-playing artwork |

## Tech stack

- **React 19** + the **React Compiler** (via Babel) for the UI, using function components, hooks, and Context — no classes, no manual DOM IDs.
- **TypeScript** end-to-end.
- **Vite** (rolldown-powered) for both the dev preview and the production extension bundle (single IIFE content script).
- **Tailwind CSS v4** + **shadcn/ui** (Button, Slider, Card) for styling, themed dark with a dynamic accent color, scoped to `:host` so it works inside a Shadow DOM.
- **Manifest V3** content script architecture — the widget is injected into an isolated Shadow DOM on `soundcloud.com`.
- **Web Worker** for a throttle-resistant playback watcher that keeps auto-advancing tracks in background tabs.
- **oxlint** for linting.

## Project structure

- `src/app.tsx` — root component wiring the context providers around the widget.
- `src/components/widget/` — the widget UI (header, now-playing, transport controls, progress bar, start button).
- `src/components/ui/` — shadcn/ui primitives.
- `src/context/` — `ShuffleProvider` (queue/playback state), `PlaybackProvider`, `HostProvider`.
- `src/hooks/` — `usePlaybackWatcher`, `useAccentColor`, `useDraggable`, `useValidPage`.
- `src/services/soundcloud/` — stateless DOM adapters for reading/driving SoundCloud's player.
- `src/content/main.tsx` — the content-script entry point that mounts the widget into a Shadow DOM.
- `src/main.tsx` — a standalone dev-preview harness (`npm run dev`).

## Getting started

```bash
npm install
npm run build   # outputs dist/content.js + dist/manifest.json
```

Load `dist/` as an unpacked extension in Chrome, then open a SoundCloud likes/playlist page and click **True Shuffle**.

For UI development without loading the extension, use the standalone preview:

```bash
npm run dev
```

## Linting

If you are developing this further, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

