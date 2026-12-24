"use client";

import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MapPin, Calendar, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Memory } from "@/types/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatCounter, resolveAssetPath } from "@/lib/assets";
import { MOTION_EASE } from "@/lib/motion";

interface MemoryDialogProps {
  memories: Memory[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function MemoryDialog({
  memories,
  activeIndex,
  onClose,
  onChangeIndex,
}: MemoryDialogProps) {
  const { setLocked } = useSmoothScroll();
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && memories[activeIndex] !== undefined;
  const activeMemory = isOpen ? memories[activeIndex] : null;

  useEffect(() => {
    setLocked(isOpen);
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight" && activeIndex !== null) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % memories.length);
      } else if (e.key === "ArrowLeft" && activeIndex !== null) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + memories.length) % memories.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      setLocked(false);
    };
  }, [isOpen, activeIndex, memories.length, onClose, onChangeIndex, setLocked]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      onChangeIndex((activeIndex + 1) % memories.length);
    } else {
      onChangeIndex((activeIndex - 1 + memories.length) % memories.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeMemory && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Memory viewer: ${activeMemory.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.1 : 0.3, ease: MOTION_EASE.out }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120A0E]/92 p-4 backdrop-blur-lg sm:p-6 lg:p-10"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-[10px] border border-[#E9D5B5]/18 bg-[#1B0D14] text-[#FFF7F0] shadow-[var(--shadow-paper)] lg:grid lg:grid-cols-12"
          >
            {/* Top bar on mobile / floating controls */}
            <div className="flex items-center justify-between border-b border-[#E9D5B5]/12 px-4 py-3 lg:hidden">
              <span className="text-xs tracking-[0.22em] text-[#E9D5B5]">
                {formatCounter(activeIndex, memories.length)}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close memory viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D5B5]/20 text-[#FFF7F0] transition-colors hover:border-[#E9D5B5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Media frame */}
            <div className="relative flex min-h-[42vh] flex-1 items-center justify-center bg-[#120A0E] p-3 sm:p-5 lg:col-span-7 lg:min-h-[68vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMemory.id}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative h-[42vh] w-full sm:h-[52vh] lg:h-[66vh]"
                >
                  {activeMemory.video ? (
                    <video
                      src={resolveAssetPath(activeMemory.video)}
                      poster={resolveAssetPath(activeMemory.poster || activeMemory.image)}
                      controls
                      playsInline
                      className="h-full w-full rounded-[4px] object-contain"
                    />
                  ) : (
                    <SafeImage
                      src={activeMemory.image}
                      alt={activeMemory.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 55vw"
                      focalPoint={activeMemory.focalPoint || "50% 40%"}
                      className="object-contain"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Story & controls panel */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="hidden items-center justify-between lg:flex">
                  <span className="text-xs tracking-[0.26em] text-[#E9D5B5]">
                    {formatCounter(activeIndex, memories.length)}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close memory viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D5B5]/20 text-[#FFF7F0] transition-colors hover:border-[#E9D5B5]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMemory.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: MOTION_EASE.out }}
                    className="lg:mt-8"
                  >
                    <h3 className="font-display text-2xl leading-tight text-[#FFF7F0] sm:text-3xl">
                      {activeMemory.title}
                    </h3>

                    {(activeMemory.date || activeMemory.location) && (
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs tracking-[0.08em] text-[#B8A5AA]">
                        {activeMemory.date && (
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#D89BA8]" />
                            {activeMemory.date}
                          </span>
                        )}
                        {activeMemory.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#D89BA8]" />
                            {activeMemory.location}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="editorial-rule my-5" />

                    <p className="text-sm leading-[1.8] text-[#FFF7F0]/86 sm:text-base">
                      {activeMemory.description}
                    </p>

                    {activeMemory.note && (
                      <p className="mt-6 font-hand text-2xl text-[#D89BA8]">
                        &ldquo;{activeMemory.note}&rdquo;
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Next / Previous navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-[#E9D5B5]/12 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex(
                      (activeIndex - 1 + memories.length) % memories.length
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9D5B5]/22 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#FFF7F0] transition-colors hover:border-[#E9D5B5]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>

                <span className="text-[11px] text-[#B8A5AA] sm:hidden">
                  Swipe or tap
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex + 1) % memories.length)
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9D5B5]/22 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#FFF7F0] transition-colors hover:border-[#E9D5B5]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
