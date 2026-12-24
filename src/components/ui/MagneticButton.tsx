"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { usePointerCapabilities } from "@/hooks/usePointerCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_SPRING } from "@/lib/motion";

interface MagneticButtonProps extends React.ComponentPropsWithRef<"button"> {
  children: React.ReactNode;
  strength?: number;
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  cursorLabel,
  onClick,
  type = "button",
  ref,
  ...rest
}: MagneticButtonProps) {
  const internalRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { hasFinePointer } = usePointerCapabilities();
  const prefersReduced = useReducedMotion();

  const magneticActive = hasFinePointer && !prefersReduced;

  const assignRef = (node: HTMLButtonElement | null) => {
    internalRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magneticActive || !internalRef.current) return;
    const rect = internalRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-12, Math.min(12, dx * strength)),
      y: Math.max(-10, Math.min(10, dy * strength)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <motion.button
      ref={assignRef}
      type={type}
      data-cursor={cursorLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={magneticActive ? { x: offset.x, y: offset.y } : undefined}
      whileHover={prefersReduced ? undefined : { scale: 1.02 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={MOTION_SPRING.tactile}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
