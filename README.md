# Personal Website

React + TypeScript + Tailwind, built with Vite. Single-page personal site, statically deployable.

## Stack
- **Vite** (build)
- **React 18 + TypeScript** (UI)
- **Tailwind CSS 3** (styling)
- **Fraunces** + **JetBrains Mono** (typography, loaded from Google Fonts)

## Develop

Uses [pnpm](https://pnpm.io). If you don't have it: `corepack enable` (ships with Node 16.13+) or `npm i -g pnpm`.

```bash
pnpm install
pnpm dev             # http://localhost:5173
pnpm build           # outputs to dist/
pnpm preview         # preview the production build
```

## Project layout

```
.
├── index.html                  # Vite entry, loads fonts
├── src/
│   ├── main.tsx                # React mount
│   ├── App.tsx                 # Page composition
│   ├── index.css               # Tailwind + small utilities
│   ├── data/
│   │   └── content.ts          # ALL content lives here — edit this
│   └── components/
│       ├── Nav.tsx             # Top navigation + Singapore clock
│       ├── Hero.tsx            # Headline + intro + CTA
│       ├── Marquee.tsx         # Scrolling tagline strip
│       ├── SectionHead.tsx     # Reusable section title block
│       ├── Work.tsx            # Selected work list
│       ├── Writing.tsx         # Essays list
│       ├── About.tsx           # Bio + facts
│       ├── Contact.tsx         # Email + socials
│       ├── Footer.tsx
│       └── Reveal.tsx          # IntersectionObserver fade-in wrapper
├── tailwind.config.js          # Design tokens (colors, fonts, animation)
├── vite.config.ts
├── netlify.toml
└── vercel.json
```

## Editing content

Everything you'd want to change — name, tagline, projects, essays, bio, email, socials — is in **`src/data/content.ts`**. The components just consume that module.

Design tokens (colors, fonts) live in **`tailwind.config.js`** under `theme.extend`.

## Deploy

Both platforms detect `pnpm-lock.yaml` and use pnpm automatically. The included `vercel.json` / `netlify.toml` pin install + build commands so behaviour matches local.

### Vercel
```bash
pnpm dlx vercel          # follow prompts
```
Or import the repo at [vercel.com/new](https://vercel.com/new). Framework preset: **Vite**.

### Netlify
```bash
pnpm dlx netlify-cli deploy --build --prod
```
Or connect the repo at [app.netlify.com](https://app.netlify.com).
