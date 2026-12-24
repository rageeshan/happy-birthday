import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();

const PALETTES = [
  { bg1: "#1c0b12", bg2: "#4d1d30", glow: "#e9d5b5", accent: "#d89ba8" },
  { bg1: "#260d17", bg2: "#6b2840", glow: "#f2ccd2", accent: "#e9d5b5" },
  { bg1: "#160f13", bg2: "#3b1726", glow: "#d89ba8", accent: "#fff7f0" },
  { bg1: "#2a121b", bg2: "#7a3047", glow: "#e9d5b5", accent: "#f2ccd2" },
  { bg1: "#1b1016", bg2: "#542235", glow: "#f2ccd2", accent: "#e9d5b5" },
  { bg1: "#220e17", bg2: "#5e243a", glow: "#e9d5b5", accent: "#d89ba8" },
];

const ASSETS = [
  {
    out: "public/images/hero/hero.webp",
    w: 1920,
    h: 1280,
    label: "HERO PHOTOGRAPH",
    title: "Your Favorite Picture Together",
    subtitle: "Replace public/images/hero/hero.webp (recommended 1920x1280)",
    palette: 0,
  },
  {
    out: "public/images/story/beginning-main.webp",
    w: 1400,
    h: 1750,
    label: "CHAPTER 02 — MAIN",
    title: "Where Our Story Began",
    subtitle: "Replace public/images/story/beginning-main.webp",
    palette: 1,
  },
  {
    out: "public/images/story/beginning-detail-1.webp",
    w: 1000,
    h: 1250,
    label: "DETAIL 01",
    title: "A Quiet Early Moment",
    subtitle: "Replace public/images/story/beginning-detail-1.webp",
    palette: 2,
  },
  {
    out: "public/images/story/beginning-detail-2.webp",
    w: 1200,
    h: 900,
    label: "DETAIL 02",
    title: "Easy From The Start",
    subtitle: "Replace public/images/story/beginning-detail-2.webp",
    palette: 3,
  },
  {
    out: "public/images/birthday/her-portrait.webp",
    w: 1200,
    h: 1500,
    label: "HER BIRTHDAY",
    title: "A Favorite Portrait of Her",
    subtitle: "Replace public/images/birthday/her-portrait.webp",
    palette: 4,
  },
  {
    out: "public/images/birthday/final.webp",
    w: 1800,
    h: 1200,
    label: "FIRST LITTLE CHAPTER",
    title: "Your Favorite Photo Together",
    subtitle: "Replace public/images/birthday/final.webp",
    palette: 5,
  },
  {
    out: "public/images/memories/memory-01.webp",
    w: 1200,
    h: 1500,
    label: "MEMORY 01 / PORTRAIT",
    title: "The First Little Moment",
    subtitle: "Replace public/images/memories/memory-01.webp",
    palette: 0,
  },
  {
    out: "public/images/memories/memory-02.webp",
    w: 1600,
    h: 1066,
    label: "MEMORY 02 / LANDSCAPE",
    title: "A Day I Wish I Could Relive",
    subtitle: "Replace public/images/memories/memory-02.webp",
    palette: 1,
  },
  {
    out: "public/images/memories/memory-03.webp",
    w: 1200,
    h: 1200,
    label: "MEMORY 03 / SQUARE",
    title: "My Favorite Kind of Happiness",
    subtitle: "Replace public/images/memories/memory-03.webp",
    palette: 2,
  },
  {
    out: "public/images/memories/memory-04.webp",
    w: 1200,
    h: 1500,
    label: "MEMORY 04 / PORTRAIT",
    title: "Ordinary Days That Felt Special",
    subtitle: "Replace public/images/memories/memory-04.webp",
    palette: 3,
  },
  {
    out: "public/images/memories/memory-05.webp",
    w: 1200,
    h: 1500,
    label: "MEMORY 05 / PORTRAIT",
    title: "A Smile I Never Get Tired Of",
    subtitle: "Replace public/images/memories/memory-05.webp",
    palette: 4,
  },
  {
    out: "public/images/memories/memory-06.webp",
    w: 1600,
    h: 1066,
    label: "MEMORY 06 / LANDSCAPE",
    title: "Somewhere In Between Laughs",
    subtitle: "Replace public/images/memories/memory-06.webp",
    palette: 5,
  },
  {
    out: "public/images/memories/memory-07.webp",
    w: 1200,
    h: 1200,
    label: "MEMORY 07 / SQUARE",
    title: "A Small Inside Joke",
    subtitle: "Replace public/images/memories/memory-07.webp",
    palette: 0,
  },
  {
    out: "public/images/memories/memory-08.webp",
    w: 1600,
    h: 1066,
    label: "MEMORY 08 / LANDSCAPE",
    title: "Golden Hour With You",
    subtitle: "Replace public/images/memories/memory-08.webp",
    palette: 1,
  },
  {
    out: "public/images/memories/memory-09.webp",
    w: 1200,
    h: 1500,
    label: "MEMORY 09 / PORTRAIT",
    title: "The Quiet Walk Home",
    subtitle: "Replace public/images/memories/memory-09.webp",
    palette: 2,
  },
  {
    out: "public/images/memories/memory-10.webp",
    w: 1200,
    h: 1200,
    label: "MEMORY 10 / SQUARE",
    title: "Little Things Worth Framing",
    subtitle: "Replace public/images/memories/memory-10.webp",
    palette: 3,
  },
  {
    out: "public/images/memories/memory-11.webp",
    w: 1600,
    h: 1066,
    label: "MEMORY 11 / LANDSCAPE",
    title: "One of My Favorite Views",
    subtitle: "Replace public/images/memories/memory-11.webp",
    palette: 4,
  },
  {
    out: "public/images/memories/memory-12.webp",
    w: 1200,
    h: 1500,
    label: "MEMORY 12 / PORTRAIT",
    title: "A Memory Worth Keeping",
    subtitle: "Replace public/images/memories/memory-12.webp",
    palette: 5,
  },
];

function escapeXml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createPlaceholderSvg(asset) {
  const pal = PALETTES[asset.palette % PALETTES.length];
  const { w, h, label, title, subtitle } = asset;
  const cx1 = Math.round(w * 0.28);
  const cy1 = Math.round(h * 0.34);
  const cx2 = Math.round(w * 0.76);
  const cy2 = Math.round(h * 0.68);
  const r1 = Math.round(Math.min(w, h) * 0.55);
  const r2 = Math.round(Math.min(w, h) * 0.48);
  const titleSize = Math.round(Math.min(w, h) * 0.044);
  const labelSize = Math.round(Math.min(w, h) * 0.017);
  const subSize = Math.round(Math.min(w, h) * 0.019);
  const pad = Math.round(Math.min(w, h) * 0.045);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bg1}" />
      <stop offset="55%" stop-color="${pal.bg2}" />
      <stop offset="100%" stop-color="#140c11" />
    </linearGradient>
    <radialGradient id="leak1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0.28" />
      <stop offset="60%" stop-color="${pal.accent}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${pal.bg1}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="leak2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${pal.bg1}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="${w}" height="${h}" fill="url(#bg)" />
  <circle cx="${cx1}" cy="${cy1}" r="${r1}" fill="url(#leak1)" />
  <circle cx="${cx2}" cy="${cy2}" r="${r2}" fill="url(#leak2)" />

  <!-- Delicate editorial film frame -->
  <rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="${pal.glow}" stroke-opacity="0.22" stroke-width="1.5" />
  <circle cx="${Math.round(w / 2)}" cy="${Math.round(h * 0.44)}" r="${Math.round(Math.min(w, h) * 0.16)}" fill="none" stroke="${pal.glow}" stroke-opacity="0.18" stroke-width="1.2" />
  <circle cx="${Math.round(w / 2)}" cy="${Math.round(h * 0.44)}" r="${Math.round(Math.min(w, h) * 0.24)}" fill="none" stroke="${pal.accent}" stroke-opacity="0.11" stroke-width="1" stroke-dasharray="4 8" />

  <!-- Minimalist star spark -->
  <path d="M ${Math.round(w / 2)} ${Math.round(h * 0.44 - 18)} L ${Math.round(w / 2 + 4)} ${Math.round(h * 0.44 - 4)} L ${Math.round(w / 2 + 18)} ${Math.round(h * 0.44)} L ${Math.round(w / 2 + 4)} ${Math.round(h * 0.44 + 4)} L ${Math.round(w / 2)} ${Math.round(h * 0.44 + 18)} L ${Math.round(w / 2 - 4)} ${Math.round(h * 0.44 + 4)} L ${Math.round(w / 2 - 18)} ${Math.round(h * 0.44)} L ${Math.round(w / 2 - 4)} ${Math.round(h * 0.44 - 4)} Z" fill="${pal.glow}" fill-opacity="0.55" />

  <text x="${Math.round(w / 2)}" y="${Math.round(h * 0.67)}" text-anchor="middle" fill="${pal.glow}" fill-opacity="0.72" font-family="Georgia, serif" font-size="${labelSize}" letter-spacing="5">${escapeXml(label)}</text>
  <text x="${Math.round(w / 2)}" y="${Math.round(h * 0.73)}" text-anchor="middle" fill="#FFF7F0" fill-opacity="0.92" font-family="Georgia, serif" font-style="italic" font-size="${titleSize}">${escapeXml(title)}</text>
  <text x="${Math.round(w / 2)}" y="${Math.round(h * 0.78)}" text-anchor="middle" fill="#E9D5B5" fill-opacity="0.56" font-family="Helvetica, Arial, sans-serif" font-size="${subSize}">${escapeXml(subtitle)}</text>
</svg>`;
}

async function run() {
  for (const asset of ASSETS) {
    const absPath = path.join(ROOT, asset.out);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const svgBuffer = Buffer.from(createPlaceholderSvg(asset));
    await sharp(svgBuffer).webp({ quality: 86 }).toFile(absPath);
  }
  console.log(`Generated ${ASSETS.length} local WebP placeholder images.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
