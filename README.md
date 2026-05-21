# Nawaf Alotaibi — personal brand site

Next.js (App Router) portfolio: hero, about, skills, career timeline, projects, achievements, resume, and contact. **Dark-first** UI with a theme toggle, Tailwind CSS tokens, and Framer Motion (with `prefers-reduced-motion` support).

## Prerequisites

- Node.js 20+
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content & resume

- Global copy and lists live in [`lib/site-content.ts`](lib/site-content.ts). Update contact links, achievements, and certifications there before sharing publicly.
- Navigation and resume path: [`lib/constants.ts`](lib/constants.ts).
- Put your PDF at **`public/nawaf-alotaibi-resume.pdf`** so download, preview, and hero CTAs work everywhere.

## Production URL (SEO)

Set `NEXT_PUBLIC_SITE_URL` to your canonical origin (no trailing slash), e.g. `https://yourdomain.com`. This powers `metadataBase`, `sitemap.xml`, and `robots.txt`. Locally it defaults to `http://localhost:3000`.

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Deploy on Vercel

1. Push the repo and import the project in [Vercel](https://vercel.com/).
2. Add `NEXT_PUBLIC_SITE_URL` under **Environment Variables** for Production (and Preview if you want correct absolute URLs there too).
3. Deploy; connect your custom domain in project settings.

No server or database is required for this version.

## Scripts

| Command       | Purpose          |
|---------------|------------------|
| `npm run dev` | Dev server       |
| `npm run build` | Production build |
| `npm run start` | Start prod server locally |
| `npm run lint`  | ESLint           |
