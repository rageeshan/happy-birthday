"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EditorialMarqueeProps {
  items: string[];
  className?: string;
  direction?: "left" | "right";
  outlined?: boolean;
}

export function EditorialMarquee({
  items,
  className = "",
  direction = "left",
  outlined = false,
}: EditorialMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: direction === "left" ? 0 : -16 },
        {
          xPercent: direction === "left" ? -16 : 0,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [prefersReduced, direction]);

  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden py-4 ${className}`}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((label, idx) => (
          <React.Fragment key={idx}>
            <span
              className={`font-display text-[clamp(2.2rem,5vw,4.5rem)] tracking-[0.06em] uppercase ${
                outlined
                  ? "text-transparent [-webkit-text-stroke:1px_rgba(61,106,150,0.32)]"
                  : "text-[#3D6A96]/18"
              }`}
            >
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#3D6A96]/28" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
