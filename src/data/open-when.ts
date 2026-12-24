import type { OpenWhenNote } from "@/types/content";

/**
 * SECTION 7 — "OPEN WHEN YOU NEED A SMILE"
 * Sealed digital envelopes she can come back to any time, even long after her birthday.
 */
export const openWhenNotes: OpenWhenNote[] = [
  {
    id: "open-miss-me",
    prompt: "Open when you miss me.",
    sealLabel: "01",
    title: "Whenever distance feels a little too loud",
    message:
      "Hey, if you're reading this, I hope you know that somewhere out there, there's someone smiling just because you're part of his life — and probably thinking about you at this exact moment too. Text me, call me, or just picture me right next to you until we see each other next.",
    closingNote: "Never far from my mind.",
  },
  {
    id: "open-bad-day",
    prompt: "Open when you're having a bad day.",
    sealLabel: "02",
    title: "On the heavy, exhausting days",
    message:
      "Take a slow breath for me. Whatever happened today doesn't get to define how wonderful you are. You don't have to carry everything alone, and you never have to pretend you're okay around me. Whenever you're ready, let me listen or distract you until things feel a little lighter.",
    closingNote: "I'm always on your side.",
  },
  {
    id: "open-cant-sleep",
    prompt: "Open when you can't sleep.",
    sealLabel: "03",
    title: "For the quiet late-night hours",
    message:
      "Put your phone down right after reading this and let your shoulders drop. Whatever thoughts are racing right now can wait until morning. Close your eyes, get cozy, and let this be a gentle reminder that you are cared for, appreciated, and completely safe.",
    closingNote: "Sweet dreams, sleepyhead.",
  },
  {
    id: "open-need-smile",
    prompt: "Open when you need a reason to smile.",
    sealLabel: "04",
    title: "A tiny reminder, just in case",
    message:
      "Think about our funniest memory together for five seconds. Also, remember that I still smile like an idiot every time you send me a random photo or a voice note. You make life effortlessly sweeter just by being yourself.",
    closingNote: "There it is — that smile.",
  },
  {
    id: "open-remember-today",
    prompt: "Open when you want to remember today.",
    sealLabel: "05",
    title: "A time capsule of your birthday",
    message:
      "No matter when you come back to open this envelope — weeks or months from now — remember how excited I was to make this for you, how grateful I was for our nearly two months together, and how genuinely happy you made me feel right at the start of our story.",
    closingNote: "Always worth coming back to.",
  },
];
