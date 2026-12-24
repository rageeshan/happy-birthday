# Asset & Photography Guide

Your photographs are the soul of this gift. This guide helps you prepare crisp, fast-loading photos that frame faces properly on every screen size.

---

## Recommended Image Formats & Sizes

- **Format:** `.webp` (best balance of quality and small file size). Modern browsers also support `.avif`, `.jpg`, and `.png`.
- **Hero & Final Full-Width Images:**
  - `public/images/hero/hero.webp` — `1920 × 1280` (or `2000px` wide landscape/3:2).
  - `public/images/birthday/final.webp` — `1800 × 1200` (landscape 3:2).
- **Birthday Portrait:**
  - `public/images/birthday/her-portrait.webp` — `1200 × 1500` (portrait 4:5).
- **Story Section (`public/images/story/`):**
  - `beginning-main.webp` — `1400 × 1750` (portrait 4:5).
  - `beginning-detail-1.webp` — `1000 × 1250` (portrait 4:5).
  - `beginning-detail-2.webp` — `1200 × 900` (landscape 4:3).
- **Memory Gallery (`public/images/memories/`):**
  - **Portrait:** `1200 × 1500` (`orientation: "portrait"`)
  - **Landscape:** `1600 × 1066` (`orientation: "landscape"`)
  - **Square:** `1200 × 1200` (`orientation: "square"`)
  - **Cinematic feature:** `1920 × 1080` (`frameStyle: "cinematic"`)

---

## Compression Guidelines

- Aim for **150 KB – 450 KB** per gallery photo and under **700 KB** for the hero image.
- Use WebP quality **82–88** (visually lossless while keeping mobile loads snappy).
- Avoid uploading raw 8 MB–15 MB camera originals straight into `public/`.

You can batch-convert photos on macOS using tools like Squoosh (`squoosh.app`), ImageOptim, or `cwebp`:

```bash
cwebp -q 85 input.jpg -o public/images/memories/memory-01.webp
```

---

## Configuring Focal Points (`focalPoint`)

Every photo configuration supports `focalPoint` (CSS `object-position`), which keeps faces centered even when a frame crops slightly between mobile and desktop:

- `"50% 50%"` — Dead center
- `"50% 25%"` — Upper center (great for portraits so heads aren't cut off!)
- `"50% 35%"` — Slightly above center (default for couple photos)
- `"30% 40%"` — Focuses slightly toward the left subject

---

## Choosing Photos That Tell a Story

1. **Mix candid and posed:** Unplanned laughs, coffee cups, car rides, or quiet walks often feel more intimate than posed portraits.
2. **Pair orientation with `orientation`:** Set `"portrait"`, `"landscape"`, or `"square"` in `src/data/memories.ts` to match the photo's real shape.
3. **Write short handwritten notes:** Keep `note` in `memories.ts` to one natural sentence you'd actually write on the back of a printed photo.
