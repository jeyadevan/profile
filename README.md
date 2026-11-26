# Jeyadevan Sankaralingam: Portfolio

Personal portfolio of a Principal Software Engineer / Frontend Architect, designed as
**"The Architect's Blueprint"**: the site reads like a frontend system-design document.

**Stack:** React 19 · TypeScript · Vite. No UI framework and no CSS library. Hand-written CSS with design tokens.

## Features

- Interactive micro-frontend architecture diagram (SVG) in the hero
- Case studies written as architecture decision records (Context → Decisions → Consequences)
- Proportional career timeline and a layered "capability stack" for skills
- `Ctrl/⌘ + K` command palette (also serves as the mobile menu), built on the native `<dialog>`
- Dark ("ink") and light ("paper") themes, saved per visitor, with no flash on load
- Accessibility: skip link, semantic landmarks, focus styles, `prefers-reduced-motion`
- Static output (~80 KB JS gzipped), security headers for both Vercel and Cloudflare

## Editing content

All content lives in **one file**: [`src/data/profile.ts`](src/data/profile.ts).
Profile, stats, case studies, experience, skills and principles are typed data, so no component changes are needed.

Before publishing:

1. Set your real `linkedin` and `github` URLs in `src/data/profile.ts`.
2. Copy your résumé to **`public/resume.pdf`** (the Résumé buttons link to `/resume.pdf`).
3. Optional: set `showPhone: true` to display your phone number in the Contact section.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deploy

Push this folder to a GitHub repository first:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

### Option A: Vercel (free Hobby plan)

1. Go to vercel.com → **Add New… → Project** → import the GitHub repo.
2. Vercel auto-detects **Vite**: build command `npm run build`, output directory `dist`.
3. Click **Deploy**. Every push to `main` redeploys automatically.
   Headers are configured in [`vercel.json`](vercel.json).

### Option B: Cloudflare Pages (free)

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → select the repo.
2. Framework preset: **Vite** (or set build command `npm run build`, output directory `dist`).
3. Under environment variables, set `NODE_VERSION` = `22` (or newer) if the build fails on an old Node.
4. **Save and Deploy**. Headers are configured in [`public/_headers`](public/_headers).

Both platforms let you attach a custom domain for free (you pay only for the domain itself).

## Project structure

```
src/
  data/profile.ts         ← all content
  components/             ← one component per section
  hooks/                  ← theme, scroll-reveal, active-section, count-up
  styles/global.css       ← design tokens + all styles
public/
  favicon.svg
  _headers                ← Cloudflare Pages headers
vercel.json               ← Vercel headers
```
