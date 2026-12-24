"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap, SplitText } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollTextRevealProps {
  text: string;
  as?: "p" | "h2" | "h3";
  className?: string;
  id?: string;
}

export function ScrollTextReveal({
  text,
  as = "p",
  className = "",
  id,
}: ScrollTextRevealProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    let splitInstance: SplitText | null = null;
    const ctx = gsap.context(() => {
      splitInstance = SplitText.create(el, {
        type: "words",
        aria: "auto",
        autoSplit: true,
        onSplit: (self) => {
          return gsap.fromTo(
            self.words,
            { opacity: 0.18, y: 6 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            }
          );
        },
      });
    }, ref);

    return () => {
      splitInstance?.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <Tag id={id} ref={ref} className={className}>
      {text}
    </Tag>
  );
}
