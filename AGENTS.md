# Agent Instructions

Static marketing/docs site for linuxthemes: Astro 5 + Tailwind CSS 4
(`@tailwindcss/vite`) and astro-expressive-code, deployed to GitHub Pages
(see `CNAME`).

## Package Manager

- Use **npm**: `npm install` (`package-lock.json` committed)

## Commands

| Task             | Command                                                                |
| ---------------- | ---------------------------------------------------------------------- |
| Dev server       | `npm run dev`                                                          |
| Production build | `npm run build` (requires network; config files fetched at build time) |
| Preview build    | `npm run preview`                                                      |
| Format           | `npx prettier --write .`                                               |

No lint or typecheck script.

## Architecture

- `src/data.js` — metadata for themes, icons, and programs.
- `src/lib/base-catalog.js` — build-time fetches the `programs` and `themes` lists from `linuxthemes/base` and filters `src/data.js` to the listed IDs in remote order.
- `src/pages/programs/[id].astro` — program detail page; composes `Details.astro` and `FilePreview.astro`.
- `src/components/FilePreview.astro` — fetches program config files from `linuxthemes/base` at build time; falls back to `CONTRIBUTING.md` when missing or failed.
- Themes: `public/styles/<theme>.css` defines `--color-*` variables (`:root` light, `.dark` overrides); `src/components/Navbar.astro` swaps the stylesheet, toggles `.dark`, and maps themes to expressive-code themes in `astro.config.mjs`.
- Search filtering runs client-side in `Programs.astro`, `Themes.astro`, and `Icons.astro` scripts.

## Key Conventions

- Keep expressive-code theme names in `astro.config.mjs` in sync with the theme map in `src/components/Navbar.astro`.
- Images go in `public/`; compress large PNGs before committing.

## External References

| Need                | File                           |
| ------------------- | ------------------------------ |
| Formatting rules    | `.prettierrc`                  |
| Deployment workflow | `.github/workflows/deploy.yml` |

## Commit Attribution

AI commits MUST include:

```
Co-Authored-By: (the agent's name and attribution byline)
```
