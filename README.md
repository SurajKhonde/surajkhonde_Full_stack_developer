# Suraj Khonde — Soul Portfolio (v2)

A Next.js 14 + Tailwind + TypeScript portfolio.
Terminal-editorial dark theme. Built to ship. Custom character. SEO-loaded.

---

## What's in this build

| Surface | Status | Notes |
|---|---|---|
| `/` Home page | ✓ | Hero + projects + experience + skills + writing + contact |
| `/sitemap.xml` | ✓ Auto-generated | Used by Google Search Console |
| `/robots.txt` | ✓ Auto-generated | Allows all crawlers |
| `/opengraph-image` | ✓ Auto-generated | 1200×630 PNG for LinkedIn/Twitter/WhatsApp previews |
| Custom favicon | ✓ | SK monogram, emerald gradient |
| 404 page | ✓ | Terminal-style "command not found" |
| JSON-LD structured data | ✓ | Person schema for Google |
| Custom anime avatar | ✓ | Hand-drawn SVG portrait, not a template |
| Fluid mobile typography | ✓ | `clamp()` ensures the hero never breaks |

Build size: **94 KB** First Load JS, **6 routes**, 100% static (OG image is edge-rendered on-demand).

---

## Quick start (local)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

---

## Deploy to Vercel (recommended — free, ~90 seconds)

1. Push this folder to a **new GitHub repo**:
   ```bash
   git init
   git add .
   git commit -m "soul portfolio v2"
   git branch -M main
   git remote add origin https://github.com/SurajKhonde/portfolio.git
   git push -u origin main
   ```

2. Go to **https://vercel.com/new** and import the repo.

3. Click **Deploy**. Done.

4. (One small thing) — once you know your final domain, open `lib/seo.ts` and update `SITE_URL`. This makes the sitemap, robots, OG image, and structured data point to the right place.

---

## Step-wise editing guide

Everything is designed so you touch ONE file per concern.

### Step 1 — Update your content

Open **`lib/data.ts`**.

This file controls every word on the site:
- `profile` — name, role, email, location, links, tagline
- `currentlyBuilding` — the live "shipping" callout
- `featuredProjects` — top 3 personal projects (పిlooopu, ChatGPT Exporter, Nexus)
- `clientWork` — smaller secondary cards (Dyntech, Mahadefi)
- `experience` — work history with metric bullets
- `skills` — stack grouped by category
- `writing` — Medium articles

Save the file — the dev server reloads automatically.

### Step 2 — Replace the resume PDF

Drop your latest resume into `public/resume.pdf`. The "Resume" button already points there.

### Step 3 — Update your real site URL

Open **`lib/seo.ts`** and change `SITE_URL` to your real production URL (once you know it).

This automatically updates:
- `<meta>` tags
- `sitemap.xml` URLs
- `robots.txt` host
- JSON-LD structured data
- OG image metadata

### Step 4 — Customize the avatar (optional)

The avatar lives in **`components/avatar.tsx`** as inline SVG. You can:
- Tweak colors by editing the gradient stops
- Adjust facial features by editing path coordinates
- Replace the whole thing with your own SVG if you ever make one

The avatar appears in two places: the hero (large, 88-112px) and the nav (small, 28px).

### Step 5 — Customize the OG image

Open **`app/opengraph-image.tsx`**. This generates the 1200×630 PNG that LinkedIn/WhatsApp/Twitter show when your link is shared. You can edit:
- Colors
- Tagline
- "Currently shipping" line
- Layout

It's React/JSX, so editing is straightforward.

### Step 6 — Customize the 404 page

Open **`app/not-found.tsx`**. The terminal `ls -la` output is editable — add or remove pages as you grow.

---

## Verifying everything works

After `npm run dev`:

| URL | What you should see |
|---|---|
| `http://localhost:3000` | Home page with avatar + name + projects |
| `http://localhost:3000/anything-bad` | Terminal-style 404 page |
| `http://localhost:3000/robots.txt` | `User-Agent: *` block |
| `http://localhost:3000/sitemap.xml` | XML with your URL |
| `http://localhost:3000/opengraph-image` | The 1200×630 PNG |
| `http://localhost:3000/favicon.svg` | SK gradient mark |

After deploying, also paste your live URL into:
- https://www.opengraph.xyz — preview how it looks on LinkedIn/Twitter
- https://search.google.com/test/rich-results — verify JSON-LD parses
- https://pagespeed.web.dev — Lighthouse score (aim 100/100/100/100)

---

## File map

```
soul-portfolio/
├── app/
│   ├── layout.tsx              ← fonts, metadata, JSON-LD
│   ├── page.tsx                ← assembles sections
│   ├── globals.css             ← design tokens
│   ├── opengraph-image.tsx     ← auto OG image (1200×630)
│   ├── sitemap.ts              ← /sitemap.xml
│   ├── robots.ts               ← /robots.txt
│   └── not-found.tsx           ← 404 page
├── components/
│   ├── avatar.tsx              ← custom SVG character
│   ├── nav.tsx
│   ├── hero.tsx
│   ├── projects.tsx
│   ├── project-card.tsx
│   ├── experience.tsx
│   ├── skills.tsx
│   ├── writing.tsx
│   ├── contact.tsx
│   ├── footer.tsx
│   ├── section-heading.tsx
│   └── icons.tsx
├── lib/
│   ├── data.ts                 ← ALL your content
│   └── seo.ts                  ← SITE_URL constant
├── public/
│   ├── favicon.svg             ← SK mark
│   └── resume.pdf              ← your resume
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## Design philosophy

- **Two fonts only** — Instrument Serif (display, italic) + JetBrains Mono (everything else).
- **One accent colour** — emerald, pulled from the ChatGPT Exporter extension.
- **No UI library, no animation library** — pure Tailwind + CSS keyframes.
- **Server Components only** — zero client-side JS for content rendering. Page is interactive instantly.
- **Dense honest content** — real numbers from real production work. No "passionate about clean code" filler.
- **Inline SVG everywhere** — icons, avatar, favicon. Zero image requests means instant loads.

---

Made by you. Shipped by you.
