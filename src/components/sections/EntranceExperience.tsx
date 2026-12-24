"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";

interface EntranceExperienceProps {
  visible: boolean;
  onDismiss: () => void;
  onCompleted?: () => void;
}

export function EntranceExperience({
  visible,
  onDismiss,
  onCompleted,
}: EntranceExperienceProps) {
  const prefersReduced = useReducedMotion();
  const { setLocked } = useSmoothScroll();
  const [opening, setOpening] = useState(false);
  const frameRectRef = useRef<SVGRectElement>(null);

  const isShowing = siteConfig.enableEntrance && visible;

  useEffect(() => {
    setLocked(isShowing);
    if (!isShowing) return;

    window.scrollTo({ top: 0, behavior: "auto" });

    const blockScrollKeys = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End"
      ) {
        e.preventDefault();
      } else if (
        e.key === " " &&
        (e.target as HTMLElement | null)?.tagName !== "BUTTON"
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", blockScrollKeys);
    return () => {
      window.removeEventListener("keydown", blockScrollKeys);
      setLocked(false);
    };
  }, [isShowing, setLocked]);

  useEffect(() => {
    if (!isShowing || prefersReduced || !frameRectRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRectRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 1.8,
          delay: 0.2,
          ease: "cinematic",
        }
      );
    });

    return () => ctx.revert();
  }, [isShowing, prefersReduced]);

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);

    const delay = prefersReduced ? 60 : 850;
    window.setTimeout(() => {
      onDismiss();
      setOpening(false);
      onCompleted?.();
      const main = document.getElementById("main-content");
      main?.focus({ preventScroll: true });
    }, delay);
  };

  return (
    <AnimatePresence>
      {isShowing && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Birthday surprise introduction"
          initial={{ opacity: 1, clipPath: "circle(140% at 50% 50%)" }}
          animate={
            opening && !prefersReduced
              ? {
                  clipPath: "circle(0% at 50% 50%)",
                  opacity: 0.25,
                }
              : {
                  clipPath: "circle(140% at 50% 50%)",
                  opacity: 1,
                }
          }
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReduced ? 0.15 : 0.35,
              ease: MOTION_EASE.editorial,
            },
          }}
          transition={{
            duration: prefersReduced ? 0.1 : 0.85,
            ease: MOTION_EASE.dramatic,
          }}
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex touch-none overscroll-none flex-col items-center justify-between overflow-hidden bg-[#EAF2FA] px-6 py-10 text-center text-[#122336]"
        >
          <Atmosphere variant="sunlight" />

          {/* Drawn architectural border */}
          <svg
            aria-hidden="true"
            className="pointer-events-none fixed inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:inset-7 sm:h-[calc(100%-3.5rem)] sm:w-[calc(100%-3.5rem)]"
          >
            <rect
              ref={frameRectRef}
              x="1"
              y="1"
              width="calc(100% - 2px)"
              height="calc(100% - 2px)"
              rx="10"
              fill="none"
              stroke="rgba(61, 106, 150, 0.22)"
              strokeWidth="1"
            />
          </svg>

          {/* Top subtle brand marker */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: MOTION_EASE.out }}
            className="relative z-10 text-[11px] uppercase tracking-[0.32em] text-[#3D6A96]"
          >
            {siteConfig.websiteName}
          </motion.div>

          {/* Center poetic reveal */}
          <motion.div
            animate={
              opening && !prefersReduced
                ? { scale: 1.06, opacity: 0, y: -18 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.65, ease: MOTION_EASE.editorial }}
            className="relative z-10 mx-auto flex max-w-2xl flex-col items-center"
          >
            <motion.p
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.9, delay: 0.2, ease: MOTION_EASE.editorial }}
              className="font-hand text-2xl text-[#3D6A96] sm:text-3xl"
            >
              Hey, birthday girl...
            </motion.p>

            <KineticHeading
              as="h1"
              immediate
              mode="chars"
              delay={0.5}
              lines={["Almost Two Months,", "A Lifetime of Little Moments"]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="mt-5 font-display text-[clamp(2.25rem,5.8vw,4.45rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#122336]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: MOTION_EASE.out }}
              className="mt-5 max-w-md text-sm leading-relaxed text-[#354C63] sm:text-base"
            >
              {siteConfig.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.3, ease: MOTION_EASE.out }}
              className="mt-10"
            >
              <MagneticButton
                cursorLabel="OPEN"
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#3D6A96]/35 bg-[#FDFEFF]/92 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#122336] shadow-[var(--shadow-envelope)] transition-colors duration-300 hover:border-[#3D6A96] hover:bg-[#3D6A96] hover:text-[#FDFEFF]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3D6A96] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#FDFEFF]" />
                <span>A little surprise for you</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Bottom made with love indicator */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.45, ease: MOTION_EASE.out }}
            className="relative z-10 flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#597087]"
          >
            <span>Made with love</span>
            <Heart className="h-3 w-3 fill-[#3D6A96] text-[#3D6A96]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
