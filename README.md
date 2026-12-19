# KashiED

An educational platform (MERN stack) for international curriculum prep (IGCSE / IB), student upskilling, and school onboarding + skill workshops.

> Status: **Frontend first.** Backend (Node / Express / MongoDB) comes later.

## Quick start
```bash
npm create vite@latest kashied-frontend -- --template react
cd kashied-frontend
npm i react-router-dom framer-motion react-hook-form
npm i -D tailwindcss @tailwindcss/vite
npm run dev
```

## Docs
| File | Purpose |
|---|---|
| `AGENTS.md` | Project context + rules for the AI coding tool (read first) |
| `THEME.md` | Colors, fonts, spacing, component styling |
| `PAGES.md` | Page-by-page spec (routes, sections, behavior) |
| `DATA.md` | Mock data shapes in `src/data/` |
| `STEPS.md` | Ordered build steps / prompt |
| `FOLDER_STRUCTURE.md` | Folder layout and component list |
| `CLIENT_BRIEF.md` | Original client instructions |

> The docs live in the repo root; the app lives in `kashied-frontend/`.

## Tech stack
Vite, React, React Router, Tailwind CSS, Framer Motion, React Hook Form, UI components from 21st.dev and React Bits.
