# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A browser-based application where users can store, organize, and easily copy/paste prompts and markdown structures they use with Claude and other LLMs. Uses tags for flexible organization and offers dark mode with a pixel art aesthetic.

## Architecture

### Frontend (Browser)
- **Storage**: Local browser storage (localStorage) for offline-first functionality
- **Components**: Minimal UI—item list, item detail/editor, tag system, copy-to-clipboard, search/filter, dark mode
- **Key concern**: Ensure copy-to-clipboard works reliably and UI is snappy
- **Dark Mode**: Cyberpunk aesthetic with neon colors (cyan, magenta, green)

### Data Model
```
Item {
  id: uuid
  content: string          — Prompt or markdown content
  tags: string[]           — Flexible tagging (use tags like "md", "prompt", "template", "code", etc.)
  createdAt: timestamp
  updatedAt: timestamp
  isFavorite: boolean
}
```

### Key Decisions
- **Tags only**: Removed labels to reduce redundancy; users tag items as needed ("md", "prompt", "template", etc.)
- **Unified storage**: Prompts and MD structures stored together, tagged for organization
- **Offline-first**: Local storage, no sync required
- **Dark mode**: Full-page dark mode with cyberpunk neon aesthetic

## Common Commands

- `npm install` — Install dependencies (run this first!)
- `npm run dev` — Start dev server at http://localhost:5173
- `npm run build` — Build for production (output to `dist/`)
- `npm run preview` — Preview production build locally

## Project Structure

```
src/
├── main.js           — Entry point
├── App.svelte        — Root component with header, dark mode toggle, info button
├── components/       — Reusable UI components
│   ├── PromptList.svelte    — Displays filtered list of items
│   ├── PromptCard.svelte    — Individual item display + edit/copy/delete/favorite actions
│   └── PromptForm.svelte    — Form to add new items (prompts or MD)
└── stores/
    ├── promptStore.js       — Svelte store for item state + localStorage sync
    └── darkModeStore.js     — Dark mode preference store
```

## Development Notes

### Storage Implementation
- `promptStore.js` uses Svelte stores wrapping localStorage
- Items automatically persist on every add/remove/update
- Store syncs on page load

### Copy-to-Clipboard Reliability
- Uses native Clipboard API (`navigator.clipboard.writeText`)
- Provides visual feedback (button text changes to "✓ Copied!" for 2 seconds)
- Test across browsers if adding fallback methods

### Features
- **+ New Prompt** — Add a prompt with tags
- **+ MD** — Add a markdown structure/template with tags
- **Edit** — Click to edit item content or tags
- **Copy** — Copy item to clipboard with visual feedback
- **Favorite** — Star items as favorites
- **Search** — Filter by content
- **Dark Mode** — Toggle cyberpunk aesthetic

### Accessibility & Styling
- All inputs properly labeled and keyboard accessible
- Copy buttons keyboard accessible
- Dark mode supports full page (including background)
- Pixel art details in decoration elements
