# dhokwal-portfolio

Personal portfolio site for [Ravinder Kumar](https://github.com/ravinderdhokwal) — a backend engineer and AgenticAI application developer. Built as a fast, static site with a developer-tooling aesthetic: monospace accents, a live status bar, and content-first pages for projects, experience, and learning notes.

## Features

- **Home** — intro, highlights, and links to GitHub, LinkedIn, and resume
- **Projects** — curated project cards with stack tags, descriptions, and links
- **Experience** — timeline of roles with concrete highlights
- **Learnings** — skill groups and a short, dated journal of notes

The layout includes a persistent status bar, responsive navigation, and a dark theme defined with CSS custom properties.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Astro](https://astro.build) 7 |
| Styling | [Tailwind CSS](https://tailwindcss.com) 4 via `@tailwindcss/vite` |
| Fonts | IBM Plex Sans & IBM Plex Mono (Google Fonts) |
| Runtime | Node.js ≥ 22.12.0 |

## Getting started

**Prerequisites:** Node.js 22.12 or later.

```sh
# Install dependencies
npm install

# Start the dev server at http://localhost:4321
npm run dev

# Build for production (output in ./dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Project structure

```text
/
├── public/                 # Static assets (favicon, resume PDF, etc.)
├── src/
│   ├── layouts/
│   │   └── Layout.astro    # Shared shell: nav, footer, status bar
│   ├── pages/
│   │   ├── index.astro     # Home
│   │   ├── projects.astro  # Project showcase
│   │   ├── experience.astro
│   │   └── learnings.astro # Skills & journal
│   └── styles/
│       └── global.css      # Theme tokens, fonts, base styles
├── astro.config.mjs
└── package.json
```

Astro maps each file in `src/pages/` to a route based on its filename (e.g. `projects.astro` → `/projects`).

## Customizing content

Most site content lives as data arrays at the top of each page file. Look for `// EDIT` comments as starting points.

| File | What to update |
| --- | --- |
| `src/pages/index.astro` | Name, tagline, highlights, social links |
| `src/pages/projects.astro` | `projects` array — name, description, stack, links |
| `src/pages/experience.astro` | `roles` array — company, period, highlights |
| `src/pages/learnings.astro` | `skillGroups` and `entries` arrays |
| `src/layouts/Layout.astro` | Site title, nav, footer links, status message |
| `src/styles/global.css` | Color palette (`:root` CSS variables) |
| `public/` | Add `resume.pdf`, images, and other static files |

## Deployment

The site builds to static HTML in `dist/` and can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.).

```sh
npm run build
```

Point your host's publish directory to `dist`. No server-side runtime is required.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build to `./dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run astro` | Run Astro CLI commands |

## License

Private portfolio project. All rights reserved.
