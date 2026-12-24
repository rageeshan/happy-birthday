import type { SiteConfig } from "@/types/content";

/**
 * CENTRAL SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace the placeholder values below with your real details before sharing.
 * See PERSONALIZATION.md for step-by-step instructions.
 */
export const siteConfig: SiteConfig = {
  websiteName: "Our Little Infinity",
  siteTitle: "Almost Two Months, A Lifetime of Little Moments",
  subtitle: "Our little corner of the internet.",
  girlfriendName: "[Her Name]",
  boyfriendName: "[My Name]",
  initials: "U & I",
  // Replace with your real relationship start date in ISO format, e.g. "2026-10-28T19:30:00+05:30"
  // Leave empty ("") to keep the live counter hidden until your real date is set.
  relationshipStartDate: "",
  // Replace with her birthday date, e.g. "December 24, 2026"
  birthdayDate: "[Birthday Date]",
  // Optional explicit year in the footer; falls back to current year when empty
  birthdayYear: "",
  heroImage: "/images/hero/hero.webp",
  heroImageFocalPoint: "50% 35%",
  finalImage: "/images/birthday/final.webp",
  finalImageFocalPoint: "50% 40%",
  birthdayImage: "/images/birthday/her-portrait.webp",
  birthdayImageFocalPoint: "50% 30%",
  // Set to true once you have configured relationshipStartDate above
  showRelationshipCounter: false,
  // Set to true once you add a local audio file at public/audio/our-song.mp3
  showMusic: false,
  audioSrc: "/audio/our-song.mp3",
  audioTitle: "Our Little Song",
  enableEntrance: true,
  easterEggMessage:
    "You found it. Just like you found a little place in my life without even trying.",
  seo: {
    pageTitle: "Our Little Infinity | Almost Two Months",
    description: "A little corner of the internet, made with love.",
    ogTitle: "Our Little Infinity — Almost Two Months, A Lifetime of Little Moments",
    ogDescription: "This is our little corner of the internet.",
    ogImage: "/images/hero/hero.webp",
  },
};
