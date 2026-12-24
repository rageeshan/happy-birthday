# Personalization Guide

Every personal detail in **Our Little Infinity** is stored in clean, human-readable TypeScript files inside `src/data/`, plus your images/audio in `public/`. You do **not** need to edit layout or animation components to make the website yours.

---

## 1. Change Her Name, Your Name, and Key Dates

Open **`src/data/site-config.ts`** and edit `siteConfig`:

```ts
export const siteConfig: SiteConfig = {
  websiteName: "Our Little Infinity",
  siteTitle: "Almost Two Months, A Lifetime of Little Moments",
  subtitle: "Our little corner of the internet.",
  girlfriendName: "Maya", // Replace "[Her Name]"
  boyfriendName: "Rageeshan", // Replace "[My Name]"
  initials: "R & M",
  relationshipStartDate: "2026-10-28T20:00:00+05:30",
  birthdayDate: "December 24, 2026",
  birthdayYear: "2026",
  showRelationshipCounter: true, // Turn on after setting relationshipStartDate
  ...
};
```

### Enabling the Live Relationship Counter

1. Set `relationshipStartDate` using an ISO date string with your timezone offset, e.g. `"2026-10-28T19:30:00+05:30"`.
2. Change `showRelationshipCounter: false` to `showRelationshipCounter: true`.
3. Until a valid date is provided, the site safely displays *"Nearly two months of us"* so it never shows wrong numbers.

---

## 2. Replace the Hero, Birthday, and Final Photographs

1. Place your chosen `.webp` (or `.jpg`/`.png`) images inside `public/images/`:
   - Hero photo: `public/images/hero/hero.webp`
   - Birthday portrait of her: `public/images/birthday/her-portrait.webp`
   - Final chapter photo together: `public/images/birthday/final.webp`
2. If you use different filenames, update `heroImage`, `birthdayImage`, and `finalImage` in **`src/data/site-config.ts`**.
3. Adjust focal points (`heroImageFocalPoint`, `birthdayImageFocalPoint`, `finalImageFocalPoint`) so faces are never cropped (see `ASSET_GUIDE.md`).

---

## 3. Edit "The Beginning" Story (Section 3)

Open **`src/data/story.ts`**:
- Update `dateLabel` with the real date you met or started talking/dating.
- Rewrite `paragraphs` with how you met, an inside detail, or the first thing you noticed about her.
- Replace the three images in `public/images/story/` (`beginning-main.webp`, `beginning-detail-1.webp`, `beginning-detail-2.webp`).
- Customize `handwrittenMarginNote`.

---

## 4. Add & Customize Memories (Section 4)

Open **`src/data/memories.ts`**. Each entry in `memories` is one item in the interactive album:

```ts
{
  id: "memory-13",
  title: "Late night ice cream run",
  description: "We couldn't stop laughing in the parking lot for twenty minutes.",
  date: "November 14, 2026",
  location: "Colombo",
  image: "/images/memories/memory-13.webp",
  alt: "Us smiling outside the ice cream shop at night",
  note: "still my favorite random Tuesday.",
  orientation: "portrait", // "portrait" | "landscape" | "square"
  focalPoint: "50% 30%",
  frameStyle: "polaroid", // "editorial" | "polaroid" | "cinematic"
}
```

You can add 10, 15, 20, or more entries here — the editorial layout adapts automatically.

### Adding a Short Video Memory (Optional)
Place a compressed `.mp4` clip in `public/videos/moment.mp4` and add `video: "/videos/moment.mp4"` plus `poster: "/images/memories/memory-02.webp"` to a memory entry.

---

## 5. Add Her 10 Portrait Photos (Chapter 04)

Open **`src/data/her-photos.ts`** and edit `herPhotos`. Place your 10 portrait photos inside `public/images/her/` (`her-01.webp` through `her-10.webp`, or update each `image` path to match your filenames) and customize each `title` and handwritten `note`.

---

## 6. Edit "Little Things I Love About You" (Section 6)

Open **`src/data/appreciation.ts`** and edit `appreciationNotes`. Add inside jokes, her little habits, or nicknames she loves.

---

## 7. Edit "Open When..." Envelopes (Section 7)

Open **`src/data/open-when.ts`** and edit `openWhenNotes`. You can add or remove envelopes as needed.

---

## 8. Edit the Love Letter (Section 9)

Open **`src/data/letter.ts`**:
- Edit `salutation`, `paragraphs`, `closing`, `signature`, and `postscript`.
- If `signature` contains `[My Name]`, it automatically falls back to `siteConfig.boyfriendName` once configured.

---

## 9. Edit Future Promises & Hidden Easter Egg (Section 10 & Footer)

- Open **`src/data/final.ts`** to customize `futureItems`, `finalRevealMessage`, and `finalWish`.
- Open **`src/data/site-config.ts`** and edit `easterEggMessage` for the secret note revealed when she clicks the tiny hidden heart in the footer.

---

## 10. Change the Color Palette

Open **`src/styles/tokens.css`** and adjust the CSS variables at the top:
- `--color-porcelain`: `#f7fafd`
- `--color-mist`: `#eaf2fa`
- `--color-sky-soft`: `#dce9f7`
- `--color-blue-accent`: `#3d6a96`
- `--color-blue-soft`: `#7ba3cc`
- `--color-navy`: `#122336`
- `--color-champagne`: `#d8c3a5`

---

## 11. Add Optional Background Music

1. Place a local MP3/M4A/OGG file at `public/audio/our-song.mp3`.
2. In **`src/data/site-config.ts`**, set:
   ```ts
   showMusic: true,
   audioSrc: "/audio/our-song.mp3",
   audioTitle: "Song Name",
   ```
3. Music never autoplays — she controls it via the discreet Play button in the top bar.

---

## 12. Enable or Disable the Entrance Screen

In **`src/data/site-config.ts`**, set `enableEntrance: false` to jump straight to the hero, or keep `true` for the full curtain opening. Animations automatically respect each visitor's system `prefers-reduced-motion` setting.

---

## 13. Build, Deploy & Keep It a Surprise

1. Run `npm run typecheck && npm run build`.
2. Deploy to an unlisted or hard-to-guess URL (e.g., via Vercel private repo or CLI upload of `out/`).
3. Do **not** share the repository publicly if it contains your private couple photos.
4. Open the deployed URL on both your phone and laptop before sending it to her to verify every photo, caption, and date!
