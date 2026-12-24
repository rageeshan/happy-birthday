import type { BeginningStoryContent } from "@/types/content";

/**
 * SECTION 3 — THE BEGINNING
 * Replace the placeholder dates, copy, and image paths with how your story began.
 */
export const beginningStory: BeginningStoryContent = {
  chapterLabel: "Chapter 02 — The Beginning",
  heading: "Every beautiful story starts somewhere.",
  supportingCopy:
    "Ours started with something simple, and became something I never knew I needed.",
  dateLabel: "[Replace with the date we started]",
  paragraphs: [
    "Looking back, it still feels kind of funny how quickly everything shifted from ordinary days into moments I started quietly hoping would last longer.",
    "Replace this paragraph with the first thing you noticed about her, the conversation that kept going past midnight, or the moment you realized she was different.",
    "It hasn't even been two months yet, and somehow, you already feel like my favorite part of every week.",
  ],
  primaryImage: {
    src: "/images/story/beginning-main.webp",
    alt: "Placeholder photograph representing where our story started",
    caption: "Where it all quietly began",
    focalPoint: "50% 40%",
  },
  secondaryImages: [
    {
      src: "/images/story/beginning-detail-1.webp",
      alt: "Placeholder detail photograph of a quiet early memory",
      caption: "First little moment",
      focalPoint: "50% 50%",
    },
    {
      src: "/images/story/beginning-detail-2.webp",
      alt: "Placeholder photograph of an early conversation or outing",
      caption: "Easy right from the start",
      focalPoint: "50% 35%",
    },
  ],
  handwrittenMarginNote: "still my favorite plot twist.",
};
