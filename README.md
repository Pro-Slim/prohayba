# Prompt Storage

A simple, offline-first browser application for storing, organizing, and copying prompts and markdown structures you use with Claude and other LLMs. Features dark mode with a cyberpunk aesthetic.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## Features

- ✨ **Quick capture** — Add prompts or MD structures with tags
- 📋 **Copy with one click** — Copy any item to clipboard instantly
- 🏷️ **Tag & organize** — Use flexible tags for organization (e.g., "prompt", "md", "template", "code")
- ✏️ **Edit anytime** — Click Edit to modify content or tags
- 🔍 **Search** — Find items by content
- ⭐ **Favorites** — Mark important items as favorites
- 🌙 **Dark Mode** — Full cyberpunk aesthetic with neon colors
- 💾 **Offline-first** — All data stored locally in your browser
- 📤 **Export** — Backup your items as JSON

## Usage

### Adding Items
- **+ New Prompt** — Add a prompt
- **+ MD** — Add a markdown structure/template

### Organization
- Use tags to categorize items: "prompt", "md", "template", "code", "snippet", etc.
- Search by content to find items quickly

### Editing
- Click "Edit" on any item to modify its content or tags
- Changes are automatically saved to localStorage

## Building for Production

```bash
npm run build
npm run preview  # Test production build locally
```

## Data Format

Items are stored in localStorage as JSON:

```json
{
  "id": "uuid",
  "content": "The prompt or markdown content",
  "tags": ["prompt", "template"],
  "createdAt": "2026-07-08T12:00:00Z",
  "updatedAt": "2026-07-08T12:00:00Z",
  "isFavorite": false
}
```
