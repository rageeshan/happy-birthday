"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

type RevealVariant = "rise" | "fade" | "mask";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  variant = "rise",
}: AnimatedSectionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (variant === "mask") {
    return (
      <motion.div
        initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{
          duration: MOTION_DURATION.slow,
          delay,
          ease: MOTION_EASE.editorial,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === "fade") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{
          duration: MOTION_DURATION.slow,
          delay,
          ease: MOTION_EASE.out,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: MOTION_DURATION.slow,
        delay,
        ease: MOTION_EASE.editorial,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
