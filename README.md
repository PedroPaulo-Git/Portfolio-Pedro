# Pedro Paulo · Portfolio

Personal portfolio at [pedrodevofc.vercel.app](https://pedrodevofc.vercel.app), in Portuguese (`/pt`) and English (`/en`).

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** with light/dark tokens (`next-themes`)
- **Motion** for scroll reveals (respects `prefers-reduced-motion`)
- Native i18n: typed dictionaries in `src/i18n/dictionaries` read with `next/root-params`, and the locale redirect in `src/proxy.ts`
- SEO: per-locale metadata, `hreflang`, generated Open Graph image, `sitemap.xml`, `robots.txt` and Person JSON-LD
- `next/image` serving AVIF/WebP, plus Vercel Analytics and Speed Insights

## Running

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

All the text lives in `src/i18n/dictionaries/pt.ts` and `en.ts`. The English file is typed against the Portuguese one, so a missing key fails the build.
Resumes are linked from Google Drive (`src/lib/links.ts`), and project screenshots (WebP) are in `public/projects/`.
