"use client";

import React, { useState } from "react";
import { ArrowUp, Heart, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/data/site-config";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { MOTION_EASE } from "@/lib/motion";

interface SiteFooterProps {
  onReplayEntrance?: () => void;
}

export function SiteFooter({ onReplayEntrance }: SiteFooterProps) {
  const { scrollTo } = useSmoothScroll();
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  const displayYear =
    siteConfig.birthdayYear.trim() || String(new Date().getFullYear());

  return (
    <footer className="relative border-t border-[#3D6A96]/15 bg-[#EAF2FA] py-14 text-[#354C63]">
      <div className="safe-px mx-auto max-w-[76rem]">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
            <span className="font-display text-lg tracking-wide text-[#122336]">
              {siteConfig.websiteName}
            </span>
            <p className="text-xs tracking-[0.14em] text-[#597087]">
              Made with love &middot; {displayYear}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {siteConfig.enableEntrance && onReplayEntrance && (
              <button
                type="button"
                onClick={onReplayEntrance}
                className="inline-flex items-center gap-2 rounded-full border border-[#3D6A96]/25 bg-[#F7FAFD] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#3D6A96] transition-colors hover:border-[#3D6A96] hover:text-[#122336]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay opening
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="inline-flex items-center gap-2 rounded-full border border-[#3D6A96]/25 bg-[#F7FAFD] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#122336] transition-colors hover:border-[#3D6A96]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </button>

            {/* Hidden Easter Egg Heart */}
            <button
              type="button"
              onClick={() => setEasterEggOpen((prev) => !prev)}
              aria-label="A tiny hidden heart"
              title="A tiny hidden note"
              className="group inline-flex h-8 w-8 items-center justify-center rounded-full text-[#7BA3CC] transition-all duration-300 hover:scale-110 hover:text-[#3D6A96]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {easterEggOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.out }}
              className="mx-auto mt-8 max-w-lg rounded-[10px] border border-[#3D6A96]/25 bg-[#FDFEFF] px-6 py-5 text-center shadow-[var(--shadow-envelope)]"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#3D6A96]">
                  A little secret
                </span>
                <button
                  type="button"
                  onClick={() => setEasterEggOpen(false)}
                  aria-label="Close secret note"
                  className="rounded-full p-1 text-[#597087] hover:text-[#122336]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="font-hand text-xl leading-relaxed text-[#122336]">
                &ldquo;{siteConfig.easterEggMessage}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
