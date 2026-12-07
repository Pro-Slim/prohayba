# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"Prompt Storage" — a browser-based, offline-first app for storing, organizing, and copying prompts and markdown structures used with Claude and other LLMs. Built with Svelte + Vite. Items are tagged (not categorized/labeled) for flexible organization, and support dark mode (cyberpunk neon) alongside a light pastel theme.

## Commands

```bash
npm run dev       # start Vite dev server (http://localhost:5173)
npm run build     # production build
npm run preview   # serve the production build locally
npm run lint      # eslint src
```

There is no test suite configured in this repo.

## Architecture

- **Entry point**: [src/main.js](src/main.js) mounts [src/App.svelte](src/App.svelte).
- **App.svelte** owns top-level UI state (which forms/panels are open) and wires `PromptForm` submit events to the `prompts` store. It also syncs the `darkMode` store to a `data-theme` attribute on `<html>`/`<body>` for CSS theming.
- **State is store-based, not prop-drilled**: two Svelte stores in [src/stores/](src/stores/) hold all persistent state:
  - `promptStore.js` — the `prompts` writable store. Wraps `localStorage` (key `"prompts"`) directly inside `add`/`remove`/`update`/`toggleFavorite`; every mutation both updates the store and re-serializes the full array to localStorage in the same call. There is no separate persistence/sync layer — components call these store methods directly.
  - `darkModeStore.js` — boolean writable store backed by `localStorage` key `"darkMode"`.
- **Components** ([src/components/](src/components/)):
  - `PromptList.svelte` — subscribes to `prompts`, applies the search filter, renders `PromptCard` per item.
  - `PromptCard.svelte` — display + inline edit mode for a single item; owns clipboard copy (`navigator.clipboard.writeText`) with a 2s "✓ Copied!" feedback state, favorite toggle, delete (with `confirm()`), and tag add/remove while editing.
  - `PromptForm.svelte` — creation form, dispatches a `submit` event with the new item's data (consumed by `App.svelte`).
- **Data model** (see also [README.md](README.md)):
  ```
  Item {
    id: uuid          // generated via the `uuid` package (v4)
    content: string
    tags: string[]
    createdAt: ISO timestamp
    updatedAt: ISO timestamp
    isFavorite: boolean
  }
  ```
- Both "New Prompt" and "+ MD" buttons in `App.svelte` add to the same underlying `prompts` store/localStorage key — MD structures and prompts are unified, distinguished only by tags (e.g. `"md"`, `"prompt"`, `"template"`), not by separate storage or item types.
- Theming is done entirely via `data-theme`/`.dark` selectors scoped per component (no CSS variables/theme file) — each component duplicates its own dark-mode style rules.

## Copy-to-Clipboard Reliability

- Uses native Clipboard API (`navigator.clipboard.writeText`), implemented in `PromptCard.svelte`.
- Provides visual feedback (button text changes to "✓ Copied!" for 2 seconds).
- Test across browsers if adding fallback methods.

## Other directories

- [MantleSyncApp/](MantleSyncApp/) is a separate, unrelated static HTML/CSS/JS prototype (a campaign-tracking tool for Mantle Network community stewards) that lives in this repo but shares no code, build, or data model with the Svelte app above. It is currently untracked in git.
