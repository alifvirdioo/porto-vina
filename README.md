# Portofolio — Vina Ayu Miranda, S.I.Kom

Interactive portfolio website for Vina Ayu Miranda, Communication Science graduate (UPN "Veteran" Jawa Timur), targeting Social Media, Journalist, Copywriter, Content Writer and Public Relations roles.

- One page, bilingual (Bahasa Indonesia / English toggle, remembered in the browser).
- Animated per section with a newsroom → broadcast → publication theme.
- Static output, deploys to Vercel with zero configuration.

Further docs:

- [docs/HRD-AUDIT.md](docs/HRD-AUDIT.md): recruiter review of the original PDF and the list of data still needed.
- [docs/ANIMATION-BLUEPRINT.md](docs/ANIMATION-BLUEPRINT.md): animation concept for every section, plus the performance and accessibility rules.

## Tech stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| Animation | [Motion](https://motion.dev) (`motion/react`, formerly Framer Motion) + CSS keyframes |
| Icons | lucide-react, plus inline SVG for LinkedIn / Instagram / WhatsApp |
| Fonts | `next/font/google`: Anton, Poppins, Libre Baskerville, DM Serif Display, Allura (same families as the PDF) |

## Run locally

Requirements: Node.js 20.9 or later, npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run lint         # ESLint
npx tsc --noEmit     # type check
npm run build        # production build (what Vercel runs)
npm run start        # serve the production build
```

## Edit the content

All text lives in **`src/content/site.ts`** (portfolio data) and **`src/content/ui.ts`** (headings, buttons, navigation). Each text has both languages:

```ts
role: t("Magang — Divisi Spesialis Media Berita & Media Sosial", "Intern — News Media & Social Media Specialist"),
```

- Wrap words in `**double asterisks**` inside experience/activity bullets to give them the highlighter effect.
- **Placeholders** start with `[ISI: …]` / `[FILL: …]`. They are outlined with a dashed border in `npm run dev` and hidden in production. Replace them with real data; see the list in [docs/HRD-AUDIT.md](docs/HRD-AUDIT.md#data-still-needed-placeholders).
- To preview placeholders in a production build, set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true`.

### Replace images

Images were extracted from the PDF, so their quality matches the compressed PDF. To use higher-resolution files, overwrite them in `public/images/…` with the **same file name**, then update `width` / `height` for that image in `src/content/site.ts` (the ratio must match).

| Folder | Content |
|---|---|
| `public/images/hero`, `about` | Cut-out portraits (transparent PNG) |
| `public/images/experience` | Portal JTV coverage, article screenshot, logo |
| `public/images/activity` | UPN Televisi, SENJA, BIBINAMU posters, infographics |
| `public/images/projects` | Digital literacy, podcast, MS Word training |
| `public/images/publications` | First pages of both journal articles |
| `public/images/certificates` | Six certificates |
| `public/og-image.jpg` | Social share preview (1200 × 630), made from PDF slide 1 |

## Project structure

```
src/
  app/            layout (SEO, fonts, JSON-LD), page, globals.css, icon.svg, robots.ts, sitemap.ts
  components/
    sections/     Navbar, Hero, About, RoleFit, Education, Skills, Experience, Activities, Projects, Certificates, Contact
    ui/           Text (placeholders + highlighter), SectionHeading, CountUp, Lightbox, BrandIcons
    Providers.tsx LanguageProvider + MotionConfig
  content/        site.ts (data), ui.ts (interface text), types.ts
  i18n/           LanguageProvider (locale stored in localStorage)
  lib/            config (site URL, placeholder switch), usePrefersReducedMotion
docs/             HRD audit, animation blueprint
```

## Push to GitHub

The repository is already initialised on branch `main` with `origin` set to `https://github.com/alifvirdioo/porto-vina.git`.

```bash
git remote -v                 # check: origin → github.com/alifvirdioo/porto-vina.git
git push -u origin main
```

If the GitHub repository already has commits (for example a README created on github.com), run this first:

```bash
git pull --rebase origin main
```

## Deploy to Vercel

### Option A: dashboard (recommended)

1. Push the code to GitHub (see above).
2. Open <https://vercel.com/new> and import `alifvirdioo/porto-vina`.
3. Framework preset: **Next.js** (detected automatically). Keep the default build command and output.
4. Click **Deploy**.
5. After the first deploy, go to **Project → Settings → Environment Variables** and add `NEXT_PUBLIC_SITE_URL` with the final URL (for example `https://porto-vina.vercel.app` or a custom domain). Redeploy so the SEO and Open Graph links use it.

Every later `git push` to `main` deploys automatically. Pull requests get preview URLs.

### Option B: Vercel CLI

```bash
npx vercel            # first run: log in and link the project (preview deploy)
npx vercel --prod     # production deploy
```

## SEO

- Title, description, keywords, canonical URL, Open Graph (`profile`) and Twitter card in `src/app/layout.tsx`.
- JSON-LD `Person` data (name, university, LinkedIn, Instagram).
- `/sitemap.xml` and `/robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`.
