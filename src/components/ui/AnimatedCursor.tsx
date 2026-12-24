"use client";

import React, { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { usePointerCapabilities } from "@/hooks/usePointerCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Subtle floating cursor badge for fine-pointer desktop devices.
 * Leaves the native cursor intact so clicking is always predictable,
 * and shows a floating editorial pill only over [data-cursor] elements.
 */
export function AnimatedCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const { hasFinePointer } = usePointerCapabilities();
  const prefersReduced = useReducedMotion();

  const active = hasFinePointer && !prefersReduced;

  useEffect(() => {
    if (!active || !pillRef.current) return;
    ensureGsapRegistered();

    const pill = pillRef.current;
    const xTo = gsap.quickTo(pill, "x", { duration: 0.24, ease: "power3.out" });
    const yTo = gsap.quickTo(pill, "y", { duration: 0.24, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 16);
      yTo(e.clientY + 16);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const nextLabel = target?.getAttribute("data-cursor") || "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => setLabel("");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full border border-[#3D6A96]/30 bg-[#FDFEFF]/92 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#122336] shadow-sm backdrop-blur-md transition-opacity duration-200 ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      {label}
    </div>
  );
}
