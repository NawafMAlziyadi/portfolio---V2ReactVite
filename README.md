# Nawaf Alotaibi — personal brand site

React + Vite portfolio: hero, about, skills, career timeline, projects, resume, and contact. **Dark-first** UI with Tailwind CSS tokens and Framer Motion (with `prefers-reduced-motion` support).

## Prerequisites

- Node.js 20+
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Content and resume

- Global copy and lists live in [`src/lib/site-content.ts`](src/lib/site-content.ts).
- Navigation and resume path: [`src/lib/constants.ts`](src/lib/constants.ts).
- Put your PDF at **`public/nawaf-alotaibi-resume.pdf`** so download, preview, and hero CTAs work everywhere.
- Profile photo: **`public/profile.png`**.

## Production URL (SEO)

Set `VITE_SITE_URL` to your canonical origin (no trailing slash), e.g. `https://yourdomain.com`.

Create `.env.local`:

```bash
VITE_SITE_URL=https://yourdomain.com
```

Update `public/sitemap.xml` and `public/robots.txt` with your production domain before deploying.

## Deploy on Vercel

1. Push the repo and import the project in [Vercel](https://vercel.com/).
2. **Framework preset:** Vite
3. **Build command:** `npm run build`
4. **Output directory:** `dist`
5. Add `VITE_SITE_URL` under Environment Variables for Production.
6. [`vercel.json`](vercel.json) includes SPA rewrites so `/projects`, `/resume`, and `/contact` work on refresh.

No server or database is required.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint |
