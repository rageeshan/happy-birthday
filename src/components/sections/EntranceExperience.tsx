"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { MOTION_EASE } from "@/lib/motion";

const STORAGE_KEY = "oli-entrance-seen";
const STORAGE_EVENT = "oli-entrance-change";

function subscribeToEntranceStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getEntranceSeenSnapshot(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getEntranceSeenServerSnapshot(): boolean {
  return false;
}

export function resetEntranceSession() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage restrictions
  }
}

interface EntranceExperienceProps {
  onCompleted?: () => void;
}

export function EntranceExperience({ onCompleted }: EntranceExperienceProps) {
  const prefersReduced = useReducedMotion();
  const { setLocked } = useSmoothScroll();
  const [opening, setOpening] = useState(false);

  const alreadySeen = useSyncExternalStore(
    subscribeToEntranceStorage,
    getEntranceSeenSnapshot,
    getEntranceSeenServerSnapshot
  );

  const visible = siteConfig.enableEntrance && !alreadySeen;

  useEffect(() => {
    setLocked(visible);
    return () => setLocked(false);
  }, [visible, setLocked]);

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);

    const delay = prefersReduced ? 50 : 750;
    window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "true");
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage restrictions
      }
      setOpening(false);
      onCompleted?.();
      const main = document.getElementById("main-content");
      main?.focus({ preventScroll: true });
    }, delay);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Birthday surprise introduction"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReduced ? 0.15 : 0.9,
              ease: MOTION_EASE.editorial,
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#160F13] px-6 py-10 text-center text-[#FFF7F0]"
        >
          {/* Ambient soft wine glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-85"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(122, 48, 71, 0.34) 0%, rgba(38, 13, 23, 0.45) 42%, rgba(22, 15, 19, 1) 80%)",
            }}
          />
          <div
            aria-hidden="true"
            className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
          />

          {/* Top subtle brand marker */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: MOTION_EASE.out }}
            className="relative z-10 text-[11px] uppercase tracking-[0.32em] text-[#E9D5B5]/70"
          >
            {siteConfig.websiteName}
          </motion.div>

          {/* Center poetic reveal */}
          <motion.div
            animate={
              opening && !prefersReduced
                ? { scale: 1.03, opacity: 0, y: -14 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.7, ease: MOTION_EASE.editorial }}
            className="relative z-10 mx-auto flex max-w-2xl flex-col items-center"
          >
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: MOTION_EASE.out }}
              className="font-hand text-2xl text-[#D89BA8] sm:text-3xl"
            >
              Hey, birthday girl...
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.65,
                ease: MOTION_EASE.editorial,
              }}
              className="mt-5 font-display text-[clamp(2.25rem,5.8vw,4.35rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#FFF7F0]"
            >
              Almost Two Months,{" "}
              <span className="block italic text-[#E9D5B5]">
                A Lifetime of Little Moments
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.05, ease: MOTION_EASE.out }}
              className="mt-5 max-w-md text-sm leading-relaxed text-[#B8A5AA] sm:text-base"
            >
              {siteConfig.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.35, ease: MOTION_EASE.out }}
              className="mt-10"
            >
              <button
                type="button"
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#E9D5B5]/40 bg-[#260D17]/80 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FFF7F0] shadow-[0_12px_32px_-10px_rgba(0,0,0,0.7)] transition-all duration-300 hover:border-[#E9D5B5] hover:bg-[#7A3047]/60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D89BA8] transition-transform duration-300 group-hover:scale-150" />
                <span>A little surprise for you</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Bottom made with love indicator */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5, ease: MOTION_EASE.out }}
            className="relative z-10 flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#B8A5AA]/75"
          >
            <span>Made with love</span>
            <Heart className="h-3 w-3 fill-[#D89BA8] text-[#D89BA8]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
