"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap, SplitText } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface KineticHeadingProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  italicLineIndices?: number[];
  italicClassName?: string;
  immediate?: boolean;
  delay?: number;
  mode?: "chars" | "words" | "lines";
  id?: string;
}

export function KineticHeading({
  lines,
  as = "h2",
  className = "",
  italicLineIndices = [],
  italicClassName = "italic text-[#3D6A96]",
  immediate = false,
  delay = 0,
  mode = "chars",
  id,
}: KineticHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const Tag = as;

  useEffect(() => {
    const el = headingRef.current;
    if (!el || prefersReduced) return;

    ensureGsapRegistered();

    let splitInstance: SplitText | null = null;
    const ctx = gsap.context(() => {
      splitInstance = SplitText.create(el, {
        type: "lines,words,chars",
        mask: "lines",
        aria: "auto",
        autoSplit: true,
        onSplit: (self) => {
          const targets =
            mode === "chars"
              ? self.chars
              : mode === "words"
                ? self.words
                : self.lines;

          const tweenVars: gsap.TweenVars = {
            yPercent: 115,
            rotateZ: mode === "chars" ? 2.2 : 0.8,
            opacity: 0,
            duration: mode === "chars" ? 0.9 : 1.0,
            stagger: mode === "chars" ? 0.016 : mode === "words" ? 0.055 : 0.12,
            ease: "cinematic",
            delay: immediate ? delay : 0,
          };

          if (!immediate) {
            tweenVars.scrollTrigger = {
              trigger: el,
              start: "top 86%",
              once: true,
            };
          }

          return gsap.from(targets, tweenVars);
        },
      });
    }, headingRef);

    return () => {
      splitInstance?.revert();
      ctx.revert();
    };
  }, [prefersReduced, immediate, delay, mode]);

  return (
    <Tag id={id} ref={headingRef} className={className}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={`block ${
            italicLineIndices.includes(i) ? italicClassName : ""
          }`}
        >
          {line}
        </span>
      ))}
    </Tag>
  );
}
