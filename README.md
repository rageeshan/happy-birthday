# Our Little Infinity

> *Almost Two Months, A Lifetime of Little Moments.*

A bespoke, static, cinematic birthday website built with Next.js App Router as a personalized romantic gift. It flows through an intimate entrance screen, full-viewport opening scene, beginning story, interactive memory album, animated timeline, folded appreciation notes, "Open when..." keepsake envelopes, birthday celebration, handwritten love letter, and future chapter.

---

## Tech Stack

- **Next.js (App Router)** with `output: "export"` for 100% static HTML/CSS/JS generation
- **TypeScript** for structured, safe content editing
- **Tailwind CSS v4** + custom CSS design tokens (`src/styles/tokens.css`)
- **Motion for React (`motion`)** for tactile spring cards, envelopes, modals, and text reveals
- **GSAP + ScrollTrigger** for desktop parallax and scroll-driven timeline progress
- **Lenis** for smooth desktop scrolling (synchronized with GSAP and disabled for `prefers-reduced-motion`)
- **Lucide React** for minimal editorial icons
- **`next/font/google`** for `Cormorant Garamond`, `Inter`, and `Caveat`

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Typecheck, lint, and build static output

```bash
npm run typecheck
npm run lint
npm run build
```

Running `npm run build` outputs a completely static website into the `out/` directory. No Node.js server, database, or backend runtime is required after building.

To preview the static `out/` folder locally:

```bash
npx serve out
```

---

## Personalization

All names, dates, stories, photos, envelopes, and the love letter live inside `src/data/`.
See **[PERSONALIZATION.md](./PERSONALIZATION.md)** for a beginner-friendly, step-by-step guide, and **[ASSET_GUIDE.md](./ASSET_GUIDE.md)** for preparing your photos and videos.

---

## Deployment

Because this project is configured with `output: "export"` and `images: { unoptimized: true }`, you can deploy the static `out/` directory anywhere.

### Option A: Vercel (Recommended for simplicity)

1. Push your personalized project to a **private** Git repository (or deploy directly via CLI without pushing photos publicly).
2. Import the repository in Vercel or run `npx vercel --prod` from the project directory.
3. Vercel automatically detects Next.js; if deploying the prebuilt `out/` folder via CLI, you can run `npx vercel out --prod`.

### Option B: Netlify

1. Build command: `npm run build`
2. Publish directory: `out`
3. Or drag-and-drop the generated `out/` folder directly into Netlify Drop.

### Option C: Cloudflare Pages

1. Build command: `npm run build`
2. Build output directory: `out`

### Option D: GitHub Pages

1. If deploying to a custom domain or user/organization root (`https://<username>.github.io/`), build normally with `npm run build`.
2. If deploying to a **project subpath** (`https://<username>.github.io/happy-birthday/`), set `NEXT_PUBLIC_BASE_PATH` during the build so all routes and local assets resolve under `/happy-birthday`:

```bash
NEXT_PUBLIC_BASE_PATH=/happy-birthday npm run build
```

3. Deploy the generated `out/` directory (making sure `.nojekyll` is present in `out/` if uploading manually so `_next/` files are served by GitHub Pages).

---

## Privacy & Sharing Notes

- **Search engines:** `src/app/layout.tsx` configures `robots: { index: false, follow: false }` so search engines are asked not to index the page.
- **`noindex` is not security:** Any static URL without authentication can still be viewed by someone who discovers or receives the link.
- **Avoid public repositories with private photos:** Keep your repository **Private** on GitHub/GitLab if it holds personal photographs, or deploy the built `out/` directory directly via CLI (`vercel` / `netlify deploy`).
- **Strict privacy:** If you require password protection, enable access protection at your hosting provider (e.g., Cloudflare Access, Vercel Deployment Protection, or Netlify Password Protection). Do not rely on client-side JavaScript passwords for real security.

---

## Asset Optimization Guidance

- Convert photos to `.webp` around `1600px–2200px` wide for heroes/cinematic frames and `1000px–1400px` for gallery prints.
- Keep optional video clips short (`5–15s`), muted or compressed MP4 (`< 8 MB`), and always supply a poster `.webp` image.
- Never commit copyrighted audio files if the repository is public.
