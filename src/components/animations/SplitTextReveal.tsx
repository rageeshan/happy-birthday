"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

interface SplitTextRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  italicLineIndices?: number[];
  delay?: number;
  immediate?: boolean;
}

export function SplitTextReveal({
  lines,
  as = "h2",
  className = "",
  lineClassName = "",
  italicLineIndices = [],
  delay = 0,
  immediate = false,
}: SplitTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span
            key={i}
            className={`block ${lineClassName} ${
              italicLineIndices.includes(i) ? "italic text-[#3D6A96]" : ""
            }`}
          >
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => {
        const isItalic = italicLineIndices.includes(i);
        return (
          <span key={i} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className={`block will-change-transform ${lineClassName} ${
                isItalic ? "italic" : ""
              }`}
              initial={{ y: "105%", opacity: 0 }}
              animate={immediate ? { y: "0%", opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
              viewport={immediate ? undefined : { once: true, amount: 0.3 }}
              transition={{
                duration: MOTION_DURATION.slow,
                delay: delay + i * 0.13,
                ease: MOTION_EASE.editorial,
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
