"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import type { OpenWhenNote } from "@/types/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

interface EnvelopeProps {
  note: OpenWhenNote;
  isOpen: boolean;
  onToggle: () => void;
}

export function Envelope({ note, isOpen, onToggle }: EnvelopeProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      layout={!prefersReduced}
      transition={MOTION_SPRING.gentle}
      className="relative"
    >
      <div
        className={`relative overflow-hidden rounded-[8px] border transition-colors duration-300 ${
          isOpen
            ? "border-[#E9D5B5]/45 bg-[#FFF7F0] text-[#260D17] shadow-[var(--shadow-paper)]"
            : "border-[#E9D5B5]/20 bg-[#1B0D14]/85 text-[#FFF7F0] shadow-[var(--shadow-print)] hover:border-[#E9D5B5]/45"
        }`}
      >
        {/* Envelope Flap Visual (when sealed or opening) */}
        {!isOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 opacity-40"
            style={{
              background:
                "linear-gradient(175deg, rgba(233,213,181,0.12) 0%, transparent 72%)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`open-when-${note.id}`}
          className="relative z-10 flex w-full items-center justify-between gap-4 p-6 text-left sm:p-7"
        >
          <div className="flex items-center gap-4">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs tracking-[0.18em] transition-colors ${
                isOpen
                  ? "border-[#7A3047]/35 bg-[#7A3047] text-[#FFF7F0]"
                  : "border-[#E9D5B5]/35 bg-[#260D17] text-[#E9D5B5]"
              }`}
            >
              {note.sealLabel}
            </span>

            <div>
              <p
                className={`text-[10px] uppercase tracking-[0.24em] ${
                  isOpen ? "text-[#7A3047]" : "text-[#D89BA8]"
                }`}
              >
                {isOpen ? "Opened note" : "Sealed envelope"}
              </p>
              <h3
                className={`mt-1 font-display text-2xl leading-snug ${
                  isOpen ? "text-[#260D17]" : "text-[#FFF7F0]"
                }`}
              >
                {note.prompt}
              </h3>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              isOpen
                ? "border-[#7A3047]/25 text-[#7A3047] hover:bg-[#7A3047]/8"
                : "border-[#E9D5B5]/25 text-[#E9D5B5]"
            }`}
          >
            {isOpen ? "Seal" : "Open"}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`open-when-${note.id}`}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, height: 0, y: -6 }
              }
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -4 }
              }
              transition={{ duration: 0.42, ease: MOTION_EASE.editorial }}
              className="overflow-hidden"
            >
              <div className="border-t border-[#7A3047]/15 px-6 pt-5 pb-7 sm:px-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7A3047]">
                  {note.title}
                </p>
                <p className="mt-3 text-base leading-[1.85] text-[#4A2B36]">
                  {note.message}
                </p>
                <p className="mt-5 font-hand text-2xl text-[#7A3047]">
                  &mdash; {note.closingNote}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
