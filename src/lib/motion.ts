/**
 * Global Motion & Choreography Tokens
 * Centralizes timing, easing curves, scale presets, and parallax depths
 * across GSAP timelines and Motion for React interactions.
 */
export const MOTION_DURATION = {
  micro: 0.18,
  fast: 0.25,
  standard: 0.5,
  slow: 0.85,
  cinematic: 1.25,
  dramatic: 1.65,
} as const;

export const MOTION_EASE = {
  out: [0.22, 1, 0.36, 1] as const,
  editorial: [0.16, 1, 0.3, 1] as const,
  dramatic: [0.77, 0, 0.175, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  gentleExit: [0.4, 0, 1, 1] as const,
} as const;

export const MOTION_SPRING = {
  gentle: { type: "spring" as const, stiffness: 210, damping: 25, mass: 0.9 },
  tactile: { type: "spring" as const, stiffness: 320, damping: 26, mass: 0.78 },
  soft: { type: "spring" as const, stiffness: 150, damping: 21, mass: 1 },
  snappy: { type: "spring" as const, stiffness: 380, damping: 30, mass: 0.7 },
};

export const PARALLAX_DEPTH = {
  backgroundType: 18,
  subtle: 8,
  moderate: 14,
  foreground: 24,
} as const;

export const IMAGE_SCALE = {
  revealStart: 1.15,
  settled: 1.0,
  hoverDesktop: 1.04,
} as const;
