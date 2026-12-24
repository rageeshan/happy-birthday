"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { IMAGE_SCALE } from "@/lib/motion";

export type MaskRevealStyle =
  | "vertical"
  | "horizontal"
  | "diagonal"
  | "circle"
  | "iris";

interface MaskedRevealProps {
  children: React.ReactNode;
  styleType?: MaskRevealStyle;
  className?: string;
  delay?: number;
  scaleFrom?: number;
  scrub?: boolean;
}

const CLIP_PATHS: Record<MaskRevealStyle, { from: string; to: string }> = {
  vertical: {
    from: "inset(16% 0% 16% 0%)",
    to: "inset(0% 0% 0% 0%)",
  },
  horizontal: {
    from: "inset(0% 100% 0% 0%)",
    to: "inset(0% 0% 0% 0%)",
  },
  diagonal: {
    from: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
    to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  circle: {
    from: "circle(8% at 50% 50%)",
    to: "circle(78% at 50% 50%)",
  },
  iris: {
    from: "inset(22% 18% 22% 18% round 18px)",
    to: "inset(0% 0% 0% 0% round 0px)",
  },
};

export function MaskedReveal({
  children,
  styleType = "vertical",
  className = "",
  delay = 0,
  scaleFrom = IMAGE_SCALE.revealStart,
  scrub = false,
}: MaskedRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || prefersReduced) return;

    ensureGsapRegistered();
    const { from, to } = CLIP_PATHS[styleType];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: scrub
          ? {
              trigger: outer,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.7,
            }
          : {
              trigger: outer,
              start: "top 85%",
              once: true,
            },
      });

      tl.fromTo(
        outer,
        { clipPath: from, opacity: 0.4 },
        {
          clipPath: to,
          opacity: 1,
          duration: 1.15,
          delay: scrub ? 0 : delay,
          ease: "cinematic",
        },
        0
      ).fromTo(
        inner,
        { scale: scaleFrom },
        {
          scale: IMAGE_SCALE.settled,
          duration: 1.35,
          delay: scrub ? 0 : delay,
          ease: "cinematic",
        },
        0
      );
    }, outerRef);

    return () => ctx.revert();
  }, [prefersReduced, styleType, delay, scaleFrom, scrub]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
