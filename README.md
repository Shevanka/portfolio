# Shevanka Kurniawan · Portfolio

Personal portfolio of Shevanka Bagus Dwiyudi Kurniawan, D4 Informatics Engineering student at Politeknik Elektronika Negeri Surabaya (PENS).

Live: [shevanka.github.io/portfolio](https://shevanka.github.io/portfolio/)

## Stack

- [Astro](https://astro.build) with TypeScript, static output
- Tailwind CSS v4, colors as CSS variables for light and dark themes
- Self-hosted fonts via Fontsource: Newsreader (headings), IBM Plex Sans (text), IBM Plex Mono (tech labels)
- Theme icons: `sun-linear` and `moon-linear` from [Solar](https://www.figma.com/community/file/1166831539721848736) by 480 Design (CC BY 4.0), via `@iconify-json/solar`
- Images optimized to WebP at build time by `astro:assets`
- Deployed to GitHub Pages by GitHub Actions

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321/portfolio
npm run build     # type check + build into dist/
npm run preview   # serve the built site
```

## Add or edit a project

Every project is one Markdown file in `src/content/projects/`. The frontmatter is checked against the schema in `src/content.config.ts`.

```yaml
---
title: HelpDesk
order: 10          # position on the page
tier: list         # flagship | featured | list
summary: Campus IT ticketing with three roles ...
stack: [Laravel 12, MySQL, Tailwind CSS]
repo: https://github.com/Shevanka/help-desk
---
```

`flagship` and `featured` projects can also have `meta`, `award`, `points`, `live`, `images` (put the files in `src/assets/projects/`) and `demoVideo` (a file name in `public/media/`).

Profile facts, skills, about text and experience live in `src/data/site.ts`.

## Themes and motion

- The theme follows the visitor's system setting on the first visit; the toggle in the nav saves the choice in `localStorage` and spreads the new colors out from the icon.
- `Story.astro` is a scroll-driven scene: a CSS 3D laptop opens on SkillMatch Campus, switches to the UAV ground station, then a phone joins with GemVoice. GSAP ScrollTrigger drives it and Lenis smooths the scroll. Device angles and positions are in `poses` in `src/scripts/scroll.ts`.
- Headings and blocks animate in and out, and scrolling up mirrors scrolling down. The trigger lines are in `src/scripts/edges.ts`. Everything else is hover transitions using only `transform` and `opacity`.
- With `prefers-reduced-motion`, or without JavaScript, the scene is a still image of the laptop and phone, and GSAP and Lenis are not loaded. The project cards hold the full text. On Windows, turning off "Animation effects" triggers this.

## Structure

```text
src/
├── assets/            profile photo and project screenshots
├── components/        page sections (Nav, Hero, ProjectCard, ProjectRow, ...)
├── content/projects/  one Markdown file per project
├── data/site.ts       profile, skills, about, experience
├── layouts/           HTML shell, theme bootstrap
├── pages/index.astro  the page
├── scripts/           theme toggle, scroll reveal, scroll story, nav state, demo video
└── styles/global.css  color tokens, fonts, motion rules
public/media/          SkillMatch demo video
```

## License

[MIT](LICENSE)
