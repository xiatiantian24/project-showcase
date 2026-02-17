# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Build to ./dist/
npm run preview  # Preview production build locally
```

No test or lint commands are configured.

## Architecture

This is an Astro 4 portfolio/showcase site for a product designer. It uses Tailwind CSS, Preact for interactive components, and TypeScript.

**Layout System**: Two distinct layouts drive the site:
- `GalleryLayout.astro` — the home page grid of project cards
- `ProjectLayout.astro` — individual project case study pages (detail metadata boxes, image galleries)
- `AboutLayout.astro` — about page

**Pages**: `src/pages/index.astro` is the gallery. Each project lives at `src/pages/projects/<slug>.astro` as a standalone Astro file with its own content and images.

**Theme System**: Light/dark mode is implemented via CSS custom properties defined in `src/styles/global.css`. There are ~13 color tokens per theme (e.g., `--color-text-main`, `--color-bg`, `--color-accent`). Always use these tokens rather than hardcoded colors. The `ThemeToggle.astro` component handles switching; SVG logos for each theme live in `public/svgs/`.

**Fonts**: Figtree (body/UI) and LT Cushion (display headlines) are loaded from `src/styles/fonts/`.

**Images and Videos**: Static images referenced from `src/assets/images/` go through Astro's image optimization pipeline. Videos are served directly from `public/videos/covers/`. Project cover images untracked in git (`public/images/<project>/`) are served from `public/`.

**Content Collections**: Defined in `src/content/config.ts` with schema validation. Images must be at least 1080px wide.

**Interactive Components**: Client-side interactivity (lightbox, accordion, cursor-follow hover effects on project cards, nav active state, view transitions) is handled via `<script>` tags in Astro components or `src/scripts/`. Preact is used where component-level reactivity is needed.

**Deployment**: Site URL is `https://xiatiantian24.github.io` (set in `astro.config.mjs`).
