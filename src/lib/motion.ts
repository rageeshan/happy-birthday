/**
 * Central Motion & Animation Tokens
 * Keeps timing and easing consistent across Motion for React and GSAP.
 */
export const MOTION_DURATION = {
  fast: 0.2,
  standard: 0.45,
  slow: 0.8,
  cinematic: 1.2,
} as const;

export const MOTION_EASE = {
  out: [0.22, 1, 0.36, 1] as const,
  editorial: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
} as const;

export const MOTION_SPRING = {
  gentle: { type: "spring" as const, stiffness: 220, damping: 26, mass: 0.9 },
  tactile: { type: "spring" as const, stiffness: 320, damping: 28, mass: 0.8 },
  soft: { type: "spring" as const, stiffness: 160, damping: 22, mass: 1 },
};
