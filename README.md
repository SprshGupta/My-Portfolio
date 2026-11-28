# Sparsh Gupta: Portfolio

A one-page personal portfolio for a Data Scientist working on NLP and Generative AI. All content is driven by a single typed data file and the site deploys to Vercel as static files.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Directory Structure](#directory-structure)
- [File Reference](#file-reference)
- [Getting Started](#getting-started)
- [How to Run](#how-to-run)
- [How to Edit Content](#how-to-edit-content)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Troubleshooting / Notes](#troubleshooting--notes)

## Overview

This repository holds the source for my personal portfolio site. It is a single-page React app with animated sections for a hero banner, profile, work experience, selected projects, a skills "toolstack" and a contact call-to-action.

It is built for two audiences:

- **Visitors** (recruiters, collaborators) who want a fast, readable summary of my background and projects.
- **Me, as maintainer**, so updating the site means editing one data file (`client/src/data/resume.ts`), not React components.

The project was scaffolded from a Replit full-stack template (React client + Express server + Drizzle ORM). Only the client is used in production: it builds to static files in `dist/public` and is hosted on Vercel. The Express server and Drizzle/Postgres setup are leftover template code; the site makes no API calls and uses no database.

## Key Features

- **Single-page layout**: Hero, About, Experience, Projects, Skills and Contact sections, composed in `client/src/pages/home.tsx`.
- **Floating pill navbar** with smooth scrolling to `#about`, `#experience`, `#projects` and `#contact`; it slides closer to the top once the page scrolls past 50px.
- **Data-driven content**: every section reads from the `resumeData` object in `client/src/data/resume.ts`.
- **Motion design**: Framer Motion entrance animations on load (`animate`) and reveal-on-scroll animations (`whileInView`, played once per section), plus hover micro-interactions on cards.
- **Styling**: Tailwind CSS v4 via the `@tailwindcss/vite` plugin, a few custom utility classes (`section-padding`, `container-wide`, `bento-card`, `nav-pill`), and Google Fonts (Inter, Bricolage Grotesk for display headings, JetBrains Mono for labels).
- **Social previews**: Open Graph and Twitter card meta tags in `client/index.html`, with `client/public/opengraph.jpg` as the preview image.
- **Static deploy**: `vite build` outputs to `dist/public`; `vercel.json` adds an SPA rewrite so every path serves `index.html`.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI framework | React 19, TypeScript 5.6 |
| Routing | Wouter (`/` and a 404 fallback) |
| Animation | Framer Motion 12 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css` |
| Components / icons | shadcn/ui primitives on Radix UI (`new-york` style), Lucide icons |
| Fonts | Google Fonts: Inter, Bricolage Grotesk, JetBrains Mono |
| Build tooling | Vite 7, `@vitejs/plugin-react`, esbuild, tsx |
| Optional local server | Node.js 20, Express 4 (template leftover) |
| Hosting | Vercel (static); Replit config also present |

## Architecture

```mermaid
flowchart LR
    data["client/src/data/resume.ts<br/>resumeData"] --> comps["Section components<br/>Hero, About, Experience,<br/>Projects, Skills, Contact"]
    comps --> home["pages/home.tsx"]
    nav["Navbar.tsx"] --> home
    home --> app["App.tsx<br/>Wouter router"]
    app --> main["main.tsx"]
    main --> html["client/index.html"]
    html -->|vite build| dist["dist/public<br/>static files"]
    dist -->|vercel.json| vercel["Vercel<br/>SPA rewrite to /index.html"]
```

- `resumeData` is a plain exported object. Each section component imports it and renders its part (for example `Projects.tsx` maps over `resumeData.projects`).
- `pages/home.tsx` stacks the sections in order: Hero, About, Experience, Projects, Skills, Contact, with `Navbar` and a fixed background layer.
- `App.tsx` wraps the router in a React Query provider and a toaster (template defaults; no queries are made).
- Vite's `root` is `client/`, so `client/index.html` is the HTML entry and `vite build` writes to `dist/public`.

## Directory Structure

Generated and vendor directories (`node_modules/`, `dist/`) are omitted.

```
My-Portfolio/
├── client/                         # Vite root: everything the browser gets
│   ├── index.html                  # HTML entry: meta/OG tags, Google Fonts, #root mount point
│   ├── public/                     # Copied as-is into the build output
│   │   ├── favicon.png             # Browser tab icon
│   │   └── opengraph.jpg           # Social preview image (og:image / twitter:image)
│   └── src/
│       ├── main.tsx                # React entry: mounts <App /> and imports index.css
│       ├── App.tsx                 # Wouter router ("/" -> Home, else NotFound) + React Query provider
│       ├── index.css               # Tailwind v4 import, theme tokens, fonts, custom utility classes
│       ├── data/
│       │   └── resume.ts           # ALL portfolio content (personal, about, experience, skills, projects)
│       ├── pages/
│       │   ├── home.tsx            # Composes the page: background, navbar, and all sections in order
│       │   └── not-found.tsx       # 404 page for unknown routes
│       ├── components/
│       │   ├── Navbar.tsx          # Floating pill nav; nav links defined in a local navItems array
│       │   ├── Hero.tsx            # Full-screen name, tagline, "Projects" and "Contact" buttons
│       │   ├── About.tsx           # "01 // Profile": about paragraph, Core Stack card, location card
│       │   ├── Experience.tsx      # "03 // Experience": job timeline with numbered achievements
│       │   ├── Projects.tsx        # "02 // Journey": project cards with tech tags and a metrics line
│       │   ├── Skills.tsx          # "04 // Capability": skill category cards with pill tags
│       │   ├── Contact.tsx         # Dark footer CTA: mailto button, social icons, copyright line
│       │   ├── ThreeBackground.tsx # Fixed full-screen background div (no three.js code despite the name)
│       │   └── ui/                 # 55 shadcn/ui primitives from the template (only card, toast and toaster are used)
│       ├── hooks/
│       │   ├── use-mobile.tsx      # Template hook: viewport-width breakpoint check
│       │   └── use-toast.ts        # Template toast state hook (backs ui/toaster)
│       └── lib/
│           ├── queryClient.ts      # React Query client (provided in App.tsx) + fetch helpers; no queries are made
│           └── utils.ts            # cn() helper (clsx + tailwind-merge) used by ui/ components
├── server/                         # Express server from the template (not used by the Vercel deploy)
│   ├── index.ts                    # Express entry: JSON logging, Vite middleware in dev, static files in prod
│   ├── vite.ts                     # Mounts Vite in middleware mode and serves client/index.html in dev
│   ├── static.ts                   # Serves dist/public with an index.html fallback in production
│   ├── routes.ts                   # Empty /api route registration scaffold
│   └── storage.ts                  # In-memory user store scaffold (unused)
├── shared/
│   └── schema.ts                   # Drizzle "users" table + Zod schema scaffold (unused)
├── script/
│   └── build.ts                    # Full build: vite build (client) + esbuild bundle of server -> dist/index.cjs
├── attached_assets/
│   └── sparsh_resume_1768385922228.pdf  # Source resume PDF (not referenced by the code)
├── vite.config.ts                  # Vite config: plugins, @ / @shared / @assets aliases, root=client, outDir=dist/public
├── vite-plugin-meta-images.ts      # Rewrites og:image / twitter:image to absolute URLs on Replit domains
├── vercel.json                     # Vercel: framework vite, build "vite build", output dist/public, SPA rewrite
├── package.json                    # npm scripts and dependencies
├── package-lock.json               # Locked dependency tree (use npm)
├── tsconfig.json                   # TypeScript config for client, server and shared (noEmit, path aliases)
├── components.json                 # shadcn/ui CLI config (style, aliases)
├── postcss.config.js               # PostCSS config (overridden by vite.config.ts, see Configuration)
├── drizzle.config.ts               # drizzle-kit config; needs DATABASE_URL (template leftover)
├── .replit                         # Replit run/deploy config (static deploy of dist/public)
└── .gitignore
```

## File Reference

Entry points are marked with ▶.

| File | Purpose | How / when to run it |
| --- | --- | --- |
| ▶ `client/index.html` | HTML entry for Vite; meta tags and fonts | Loaded automatically by `npm run dev:client`, `npm run dev` and `npx vite build` |
| ▶ `client/src/main.tsx` | React entry; mounts `<App />` | Referenced by `index.html`; not run directly |
| `client/src/App.tsx` | Router and providers | Edit to add routes |
| `client/src/pages/home.tsx` | Section order on the page | Edit to reorder, add or remove sections |
| `client/src/data/resume.ts` | All portfolio content | Edit to change text, experience, projects, skills (see [How to Edit Content](#how-to-edit-content)) |
| `client/src/components/*.tsx` | One component per section | Edit for layout, styling or hardcoded labels |
| `client/src/index.css` | Global styles and Tailwind theme | Edit for fonts, colors, custom utility classes |
| `client/public/*` | Static assets served at `/` | Replace `favicon.png` / `opengraph.jpg` to change icon and social preview |
| ▶ `server/index.ts` | Express server (dev + prod modes) | `npm run dev` (dev) or `npm start` after `npm run build` (prod) |
| ▶ `script/build.ts` | Full client + server build | `npm run build` |
| `vite.config.ts` | Vite build config | Used by every Vite command |
| `vite-plugin-meta-images.ts` | OG image URL rewrite on Replit | Runs inside Vite; no-op outside Replit |
| `vercel.json` | Vercel build and routing | Read by Vercel on deploy |
| `tsconfig.json` | Type checking | `npm run check` |
| `drizzle.config.ts` / `shared/schema.ts` | Drizzle scaffold | `npm run db:push` (requires `DATABASE_URL`; not needed for the site) |
| `.replit` | Replit workspace and deploy | Used only when the repo is opened on Replit |

## Getting Started

### Prerequisites

- **Node.js 20+** (matches `@types/node` ^20 and the Replit `nodejs-20` module)
- **npm** (a `package-lock.json` is committed)
- Git

### Clone and install

```bash
git clone https://github.com/SprshGupta/My-Portfolio.git
cd My-Portfolio
npm install
```

### Environment variables

No `.env` file is required to run, build or deploy the site. These variables are read by the optional server and tooling:

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Port for the Express server in `npm run dev` / `npm start`. Defaults to `3000`. |
| `NODE_ENV` | No | `production` makes the Express server serve built files; otherwise it runs Vite middleware. Set by the npm scripts. |
| `DATABASE_URL` | Only for `npm run db:push` | PostgreSQL connection string for the Drizzle scaffold. The site does not use a database. |
| `REPL_ID` | No | Set by Replit; enables the Replit cartographer and dev-banner Vite plugins in development. |
| `REPLIT_INTERNAL_APP_DOMAIN` / `REPLIT_DEV_DOMAIN` | No | Set by Replit; used by `vite-plugin-meta-images.ts` to build absolute OG image URLs. |

## How to Run

All commands are run from the repository root.

| Task | Command | What runs |
| --- | --- | --- |
| Local dev, client only (recommended) | `npm run dev:client` | Vite dev server with hot reload at http://localhost:5000 (config: `vite.config.ts`, root `client/`) |
| Local dev, Express + Vite | `npm run dev` | `tsx server/index.ts`; Express mounts Vite in middleware mode at http://localhost:3000 (or `$PORT`) |
| Static production build (what Vercel runs) | `npx vite build` | Builds `client/` into `dist/public` |
| Preview the static build | `npx vite preview` | Serves `dist/public` locally (Vite prints the URL, default port 4173) |
| Full build (client + server bundle) | `npm run build` | `tsx script/build.ts`: deletes `dist/`, runs `vite build`, bundles `server/index.ts` to `dist/index.cjs` |
| Run the production server | `npm start` | `node dist/index.cjs` with `NODE_ENV=production`; serves `dist/public` with an SPA fallback |
| Type check | `npm run check` | `tsc` over `client/src`, `server` and `shared` (no output files) |
| Push DB schema (unused) | `npm run db:push` | `drizzle-kit push` using `drizzle.config.ts`; needs `DATABASE_URL` |

There is no test suite, Dockerfile or Makefile in this repository.

## How to Edit Content

All text content lives in **`client/src/data/resume.ts`**, which exports one object, `resumeData`. Edit the values, save, and the dev server reloads. Field names must stay the same because the components read them directly; there is no separate type definition, so TypeScript infers the shape from the object itself and `npm run check` will catch missing or renamed fields.

### Hero (top of the page): `Hero.tsx`

| Field | Where it appears |
| --- | --- |
| `personal.name` | The large heading. It is split on the first space: the first word is shown on line one, the rest on line two with the blue-cyan gradient. |
| `personal.tagline` | The sentence beside the buttons. |
| `personal.email` | The "Contact" button (`mailto:` link). |

The "Available for new projects" badge and button labels are hardcoded in `Hero.tsx`.

### About ("01 // Profile"): `About.tsx`

| Field | Where it appears |
| --- | --- |
| `about` | The paragraph under the "Building intelligent systems that scale." headline. |
| `personal.location` | The gradient "Base" card. |

The headline and the "Core Stack" list (Language Models, Autonomous Agents, Cloud-Native AI, Deep Learning) are hardcoded in `About.tsx`.

### Experience ("03 // Experience"): `Experience.tsx`

`experience` is an array; each object becomes one row, rendered in array order (put the most recent job first).

```ts
{
  company: "Company name",          // left column, large text
  role: "Job title",                // right column heading
  period: "Month YYYY - Present",   // small label above the company
  description: "One or two sentences about the role.",
  achievements: [                   // each string becomes a numbered card (01, 02, ...)
    "Achievement with a measurable result.",
  ],
}
```

Add a job by adding another object to the array. The achievement numbers are built as `"0" + (i + 1)`, so a tenth achievement would show as `010`.

### Projects ("02 // Journey"): `Projects.tsx`

`projects` is an array; each object becomes a card in a two-column grid, in array order.

```ts
{
  title: "Project title",
  description: "What it does, how it was built, and the outcome.",
  tech: ["Python", "PyTorch"],      // pill tags at the top of the card; must be unique within a project (used as React keys)
  metrics: "100ms latency",         // optional footer line; omit or set to "" to hide it
}
```

The "Selected Works" heading and the "Pioneering the next generation of AI products." line are hardcoded in `Projects.tsx`. Cards have no link target; the arrow icon is decorative.

### Skills ("04 // Capability"): `Skills.tsx`

`skills` is an array of categories; each becomes a card.

```ts
{ category: "Languages", items: ["Python", "SQL"] }  // items must be unique within a category
```

Layout note: `Skills.tsx` makes the card at **index 4** (the fifth category) span two columns on large screens (`index === 4 ? 'lg:col-span-2'`). With five categories this fills the last row of the three-column grid. If you add or remove categories, adjust that condition so the grid still lines up.

### Contact (footer): `Contact.tsx`

| Field | Where it appears |
| --- | --- |
| `personal.email` | The "Start Conversation" button (`mailto:` link). |
| `personal.name` | The copyright line (`© 2026 <name>`). The year is hardcoded. |

The LinkedIn and GitHub icon buttons have `href="#"` hardcoded; they do **not** read `personal.social`. To make them work, change those two `href` values in `Contact.tsx` to `resumeData.personal.social.linkedin` and `resumeData.personal.social.github`.

### Fields in `resume.ts` that are not currently rendered

These exist in the data file but no component reads them, so editing them has no visible effect until a component uses them:

- `personal.role`
- `personal.phone`
- `personal.social` (`github`, `linkedin`, `portfolio`): the GitHub and LinkedIn URLs are also marked `// Placeholder`
- `education` (array of `{ degree, institution, year, score }`)

### Things outside `resume.ts`

| To change | Edit |
| --- | --- |
| Navbar links | `navItems` array in `client/src/components/Navbar.tsx` (each `href` must match a section `id`: `about`, `experience`, `projects`, `skills`, `contact`) |
| Section order | `client/src/pages/home.tsx` |
| Section labels ("01 // Profile" etc.) | The `<h2>` in each section component |
| Browser title / social preview text | `og:*` and `twitter:*` meta tags in `client/index.html` (there is no `<title>` tag yet) |
| Social preview image / favicon | Replace `client/public/opengraph.jpg` / `client/public/favicon.png` (keep the file names) |
| Fonts | Google Fonts `<link>` in `client/index.html` and `--font-*` variables in `client/src/index.css` |
| Colors | Mostly Tailwind classes in the components (blue-600 to cyan-500 gradient, zinc greys); theme tokens in `:root` in `client/src/index.css` |

## Configuration

| File | Key options |
| --- | --- |
| `vite.config.ts` | `root: client/`; `build.outDir: dist/public`; aliases `@` -> `client/src`, `@shared` -> `shared`, `@assets` -> `attached_assets`; plugins: React, Tailwind, Replit runtime-error overlay, meta-images; Replit cartographer and dev-banner only when `REPL_ID` is set and not in production; dev server binds `0.0.0.0` and denies dotfiles. |
| `vercel.json` | `framework: vite`, `buildCommand: vite build`, `outputDirectory: dist/public`, rewrite `/(.*)` -> `/index.html`. |
| `tsconfig.json` | `strict`, `noEmit`, `moduleResolution: bundler`, path aliases `@/*` and `@shared/*`. |
| `client/src/index.css` | Tailwind v4 `@import "tailwindcss"`, `@theme inline` font and color tokens, custom classes `section-padding`, `container-wide`, `bento-card`, `nav-pill`. |
| `components.json` | shadcn/ui CLI settings (`new-york` style, aliases). It points at `tailwind.config.ts`, which does not exist (Tailwind v4 is configured in CSS). |
| `postcss.config.js` | Lists `tailwindcss` and `autoprefixer`, but `vite.config.ts` sets `css.postcss.plugins: []` inline, so this file is not used by Vite. |
| `.replit` | Replit run command, ports, and a static deployment that runs `npm run build` and publishes `dist/public`. |

## Deployment

### Vercel (primary)

1. Import the GitHub repository in Vercel.
2. No settings are needed: `vercel.json` already sets the framework (`vite`), build command (`vite build`), output directory (`dist/public`) and the SPA rewrite.
3. No environment variables are required.

Every push to the connected branch triggers a new build. To check the output locally first:

```bash
npx vite build && npx vite preview
```

### Replit (alternative)

`.replit` defines a static deployment: it runs `npm run build` and publishes `dist/public`.

There is no Docker, Kubernetes or CI configuration in this repository.

## Troubleshooting / Notes

- **Social icons go nowhere.** The LinkedIn and GitHub buttons in `Contact.tsx` use `href="#"`, and the URLs in `personal.social` are placeholders. See [Contact](#contact-footer-contacttsx).
- **Education is not shown.** `resumeData.education` has data but no component renders it.
- **Section numbers are out of order on the page.** The page order is About (01), Experience (03), Projects (02), Skills (04). Change the `<h2>` labels or the order in `home.tsx` to match.
- **No `<title>` tag.** `client/index.html` has OG/Twitter titles but no `<title>`, so the browser tab shows the URL.
- **`bg-dot-pattern` is undefined.** `ThreeBackground.tsx` uses the class `bg-dot-pattern`, which is not defined in `index.css`, so the background is a plain color. `three`, `@react-three/fiber` and `@react-three/drei` are installed but not imported anywhere.
- **`npm start` fails with "Could not find the build directory".** Run `npm run build` first; the server serves `dist/public`.
- **`npm run db:push` throws "DATABASE_URL, ensure the database is provisioned".** Expected: the Drizzle setup is an unused template leftover and needs a Postgres URL.
- **`npm run dev` vs `npm run dev:client` ports.** The Express dev server defaults to port 3000 (or `$PORT`); the Vite-only dev server is fixed at 5000.
- **Template leftovers.** The Express server, `shared/schema.ts`, `drizzle.config.ts`, `server/storage.ts`, most of `components/ui/`, `lib/queryClient.ts`, and dependencies such as `passport`, `express-session`, `pg`, `connect-pg-simple` and `recharts` come from the Replit template and are not needed by the static site. `server/vite.ts` imports `nanoid`, which is only present as a transitive dependency.
- **Personal data in the repo.** `resume.ts` contains an email address and phone number, and `attached_assets/` holds a resume PDF. Both are public once the repository is public.

