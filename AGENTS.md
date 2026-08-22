# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Static marketing/docs site for linuxthemes, built with Astro 5 + Tailwind CSS 4
(via `@tailwindcss/vite`) and astro-expressive-code. Deployed as a static site
(GitHub Pages, see `CNAME`).

## Commands

- `npm install` — install dependencies (`node_modules` is not committed)
- `npm run dev` — dev server
- `npm run build` — production build (requires network access; see below)
- `npm run preview` — serve the built site
- Formatting: `npx prettier --write .` (there is no lint/typecheck script)

## Code style

Enforced by `.prettierrc` for `.astro` files:
tabs, no semicolons, single quotes (incl. JSX attributes), trailing commas,
`arrowParens: avoid`, very large printWidth (don't manually wrap long lines).

## Architecture

- `src/data.js` — single source of truth: `themesData`, `iconData`,
  `programData`. Add/edit programs, themes, icons here only.
- `src/pages/programs/[id].astro` — program detail page; composes
  `Details.astro` (links) and `FilePreview.astro` (config file tabs).
- `src/components/FilePreview.astro` — fetches each program's config files
  from raw.githubusercontent.com/linuxthemes/base **at build time**; builds
  fall back to CONTRIBUTING.md when a file is missing or the request fails.
- Theme system:
  - `public/styles/<theme>.css` defines `--color-*` CSS variables
    (`:root` = light, `.dark` overrides).
  - Navbar dropdown swaps the `<link id="theme">` stylesheet and toggles the
    `.dark` class; mode follows `prefers-color-scheme` with manual toggle.
  - Code block themes are listed in `astro.config.mjs` (expressive-code) and
    scoped via the `data-theme` attribute; keep names in sync with the navbar
    theme map.
- Search: the navbar `#search` input drives client-side filtering implemented
  in per-component `<script>` blocks (Programs/Themes/Icons).

## Conventions

- Never commit secrets or keys.
- Images go in `public/`; compress large PNGs before committing.
- Keep commits focused; match existing quote/format style before committing.
