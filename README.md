# Ishaan Gupta — Packaging Designer Portfolio

A premium dark-themed portfolio for Ishaan Gupta, a packaging designer based in
Bhilai, India. Built with Next.js 16, React 19, Tailwind CSS 4, and Framer Motion.

---

## Quick start (local)

```bash
bun install
bun run dev
# open http://localhost:3000
```

> `npm install && npm run dev` works too — Bun is only required because the
> lockfile (`bun.lock`) is committed. If you prefer npm, delete `bun.lock` first.

Production build:

```bash
bun run build
bun run start
```

---

## Deploy to Vercel (recommended — free, permanent URL)

### Option A — Import from GitHub (best, keeps your site updatable)

1. Push this folder to a GitHub repository (see **Push to GitHub** below).
2. Go to <https://vercel.com/new> and sign in with GitHub.
3. Click **Import** on your repository.
4. Vercel auto-detects Next.js. Leave the defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build` (auto-filled from `vercel.json`)
   - **Install Command:** `bun install` (auto-filled)
5. Click **Deploy**. Your site is live at `https://<project-name>.vercel.app`
   within ~2 minutes.
6. (Optional) Add a custom domain under **Project → Settings → Domains**.

No environment variables are needed — the portfolio is fully static.

### Option B — Drag & drop (fastest, no GitHub)

1. Zip this entire folder.
2. Go to <https://vercel.com/new> → **Deploy** tab.
3. Drag the ZIP onto the page. Vercel builds and deploys it directly.

> Option B is quick, but Option A is better long-term: every `git push` to
> `main` re-deploys automatically.

---

## Push to GitHub

From inside this folder:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Create the empty repo first at <https://github.com/new> (do **not** add a
README/license — it would conflict with your local commit).

---

## Project structure

```
.
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout, fonts, SEO metadata, JSON-LD
│   │   ├── page.tsx              # Home — composes all portfolio sections
│   │   ├── globals.css           # Tailwind 4 + theme tokens (premium dark)
│   │   └── api/route.ts          # Stub hello-world route (unused by portfolio)
│   ├── components/
│   │   ├── portfolio/            # All portfolio sections (20 files)
│   │   │   ├── hero.tsx          # Hero with portrait + CTAs
│   │   │   ├── about.tsx
│   │   │   ├── selected-work.tsx # Project cards grid
│   │   │   ├── luma-project-detail.tsx
│   │   │   ├── project-02-detail.tsx
│   │   │   ├── project-03-detail.tsx
│   │   │   ├── services.tsx
│   │   │   ├── process.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── tools.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── resume.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── animations.tsx    # Framer Motion variants
│   │   │   ├── lightbox.tsx
│   │   │   ├── animated-counter.tsx
│   │   │   └── project-image-placeholder.tsx
│   │   └── ui/                   # shadcn/ui primitives (used by portfolio)
│   ├── lib/
│   │   ├── site.ts               # Name, email, phone, socials
│   │   ├── projects.ts           # LUMA + 2 template projects data
│   │   └── utils.ts              # cn() helper
│   └── hooks/                    # use-mobile, use-toast
├── public/
│   ├── profile/ishaan-gupta.jpg  # Hero portrait
│   ├── projects/luma/            # 5 LUMA project images
│   ├── projects/project-02-label-design/
│   ├── projects/project-03-packaging-design/
│   ├── resume.pdf                # Downloadable resume (View/Download buttons)
│   ├── resume.html               # Legacy HTML resume (not linked)
│   ├── favicon.svg
│   └── logo.svg
├── next.config.ts
├── vercel.json                   # Vercel build config
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── components.json               # shadcn/ui config
├── package.json
└── bun.lock
```

---

## Notes

- **No database / no auth / no API keys required.** A Prisma client
  (`src/lib/db.ts`) exists in the template but is **not imported anywhere** in
  the portfolio. It's safe to ignore or delete.
- **Fonts** load via `next/font/google` (Geist + Geist Mono) — bundled at build
  time, no runtime font fetches.
- **Resume** lives at `public/resume.pdf`. The "Download Resume" button serves
  it as `Ishaan-Gupta-Resume.pdf`; "View Resume" opens it in a new tab.
- **SEO** is configured in `src/app/layout.tsx` (Open Graph, Twitter cards,
  JSON-LD `Person` schema). Update `siteUrl` there to your real domain after
  deploy for correct canonical URLs.

---

© Ishaan Gupta
