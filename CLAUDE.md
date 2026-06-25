# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Layout

```
kedai-rempah/              ← git root & Next.js app root
├── src/
│   ├── app/               ← App Router entry (layout.tsx, page.tsx, globals.css)
│   └── components/        ← 7 section components (Navbar, Hero, About, Menu, Ambiance, Location, Footer)
└── public/                ← Static assets
```

## Commands

```bash
npm run dev      # Start dev server with Turbopack
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint (flat config, eslint 9)
```

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| React | 19 |
| Language | TypeScript 5 — strict mode |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` |
| Linting | ESLint 9 flat config (`eslint.config.mjs`) |
| Bundler | Turbopack (`next dev --turbopack`) |

## Architecture

**App Router only.** No Pages Router. Route segments live under `src/app/`.

**Import alias:** `@/*` → `src/*` (configured in `tsconfig.json` paths). Always use `@/` over relative imports.

**Fonts:** Playfair Display (`--font-playfair`, serif) + DM Sans (`--font-dm-sans`, sans) via `next/font/google` in `layout.tsx`. Mapped to Tailwind's `font-serif` / `font-sans` utilities in `globals.css` via `@theme inline`.

**Tailwind v4 note:** Config is PostCSS-only (`postcss.config.mjs`) — no `tailwind.config.js` file. Theme customization goes in `globals.css` using `@theme` directives, not a JS config.

**ESLint flat config:** Uses `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`. Rules are in `eslint.config.mjs`, not `.eslintrc`.

## Breaking Changes Warning

Next.js 16 + React 19 may differ from training data. Before modifying routing, rendering, or data-fetching patterns, check `node_modules/next/dist/docs/` for the current API reference.
