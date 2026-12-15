# Lecturate

Lecturette and group discussion preparation for selection boards (ISSB-style).

- **How to Speak**: the 3–4 minute structure, frameworks for dividing any topic, and what to do when you know nothing.
- **Topics**: 109 English and 123 Urdu (Roman Urdu) topics. Each has a stand, a quote to use (Urdu quotes with English translation), opening, 4 points, the other side, facts, a way forward and a conclusion. Urdu topics also include ready Roman Urdu lines.
- **Theme Banks**: 11 reusable argument banks (polarization, nationalism, AI…).
- **Practice**: random topic → 2-minute preparation timer → speaking timer with a 3:00–4:00 target zone.

Search, filters (language, category, saved), saved topics (stored in the browser), dark mode, print-friendly topic pages.

## Tech

React 19 + TypeScript, Vite 8, React Router 7. No backend and no environment variables: it is a static site.

```
src/
  main.tsx, App.tsx        entry + routes (each page is lazy-loaded)
  components/              Layout, Icon, TopicCard, loading/error states
  pages/                   Home, Guide, Topics, TopicDetail, Themes, ThemeDetail, Practice, NotFound
  lib/                     data loading, hooks (saved topics, theme, stopwatch), search, topic-type frameworks
  data/                    guide.json, themes.json, meta.json (small, bundled)
  styles/global.css        design tokens (light/dark), layout, components, print
public/data/topics.json    the topic library (~750 KB), fetched on demand and cached
vercel.json                SPA rewrites + cache headers
```

## Run locally

Requires Node 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Deploy to Vercel

**Option A: from GitHub (recommended)**

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. If the app is not at the repository root, set **Root Directory** to `lecturate-app`.
4. Vercel detects Vite automatically (build `npm run build`, output `dist`). Click **Deploy**.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

`vercel.json` rewrites every route to `index.html`, so links like `/topics/U31` work when opened directly or refreshed.

## Editing content

- Topics: `public/data/topics.json` (one object per topic; `id` like `E001` / `U001` is used in URLs).
- Theme banks: `src/data/themes.json`. The guide: `src/data/guide.json`.
- If you add or remove topics, update the counts and categories in `src/data/meta.json` to match.

Facts and current affairs are current to late 2025.
