import type { Memory } from "@/types/content";

/**
 * SECTION 4 — OUR MEMORIES (PHOTO & VIDEO GALLERY)
 * Add up to 10–20+ memories by adding objects to this array and placing
 * your image/video files under public/images/memories/ or public/videos/.
 *
 * Supported orientations: "portrait" | "landscape" | "square"
 * Supported frameStyle: "editorial" | "polaroid" | "cinematic"
 */
export const memories: Memory[] = [
  {
    id: "memory-01",
    title: "The first little moment",
    description:
      "Replace with the memory behind your very first favorite photo together — where you were, and what made it stick in your mind.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-01.JPG",
    alt: "Placeholder memory 1 — The first little moment",
    note: "didn't know it yet, but this became a favorite.",
    orientation: "portrait",
    focalPoint: "50% 35%",
    frameStyle: "polaroid",
  },
  {
    id: "memory-02",
    title: "A day I wish I could relive",
    description:
      "One of those afternoons where time moved way too fast and neither of us really wanted to say goodbye.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-2.jpg",
    alt: "Placeholder memory 2 — A day I wish I could relive",
    note: "could have stayed here all evening.",
    orientation: "portrait",
    focalPoint: "50% 45%",
    frameStyle: "editorial",
  },
  {
    id: "memory-03",
    title: "My favorite kind of happiness",
    description:
      "Nothing extravagant — just laughing about something small until we forgot what started it in the first place.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-3.JPG",
    alt: "Placeholder memory 3 — My favorite kind of happiness",
    note: "my favorite sound.",
    orientation: "portrait",
    focalPoint: "50% 30%",
    frameStyle: "polaroid",
  },
  {
    id: "memory-04",
    title: "One of those ordinary days that felt special",
    description:
      "Even a completely normal day turns into something I remember simply because you were part of it.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-4.jpg",
    alt: "Placeholder memory 4 — Ordinary day that felt special",
    note: "ordinary day, favorite company.",
    orientation: "portrait",
    focalPoint: "50% 35%",
    frameStyle: "editorial",
  },
  {
    id: "memory-05",
    title: "A smile I never get tired of seeing",
    description:
      "This is the one I catch myself scrolling back to whenever I miss you in the middle of a busy day.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-05.jpg",
    alt: "Placeholder memory 5 — A smile I never get tired of seeing",
    note: "right here — that smile.",
    orientation: "portrait",
    focalPoint: "50% 25%",
    frameStyle: "polaroid",
  },
  {
    id: "memory-06",
    title: "Somewhere in between laughs",
    description:
      "An unposed frame, slightly imperfect, and somehow way better than any picture we tried to plan.",
    date: "[Replace Date]",
    location: "[Replace Place]",
    image: "/images/memories/memory-06.jpg",
    alt: "Placeholder memory 6 — Somewhere in between laughs",
    note: "unplanned frames are always the best.",
    orientation: "portrait",
    focalPoint: "50% 45%",
    frameStyle: "editorial",
  },
];
