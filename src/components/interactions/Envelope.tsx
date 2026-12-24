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
      whileHover={prefersReduced || isOpen ? undefined : { y: -2 }}
      transition={MOTION_SPRING.gentle}
      className="relative"
    >
      <div
        className={`relative overflow-hidden rounded-[8px] border transition-colors duration-300 ${
          isOpen
            ? "border-[#3D6A96]/35 bg-[#FDFEFF] text-[#122336] shadow-[var(--shadow-paper)]"
            : "border-[#3D6A96]/20 bg-[#F7FAFD]/92 text-[#122336] shadow-[var(--shadow-envelope)] hover:border-[#3D6A96]/42"
        }`}
      >
        {/* Envelope flap with 3D fold angle */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : {
                  rotateX: isOpen ? 180 : 0,
                  opacity: isOpen ? 0.12 : 0.65,
                }
          }
          transition={{ duration: 0.48, ease: MOTION_EASE.editorial }}
          style={{
            transformOrigin: "top center",
            background:
              "linear-gradient(175deg, rgba(199,220,240,0.5) 0%, transparent 74%)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-14"
        />

        <button
          type="button"
          data-cursor={isOpen ? "SEAL" : "OPEN"}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`open-when-${note.id}`}
          className="relative z-10 flex w-full items-center justify-between gap-4 p-6 text-left sm:p-7"
        >
          <div className="flex items-center gap-4">
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { scale: isOpen ? 1.05 : 1 }
              }
              transition={MOTION_SPRING.tactile}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs tracking-[0.18em] transition-colors ${
                isOpen
                  ? "border-[#3D6A96] bg-[#3D6A96] text-[#FDFEFF]"
                  : "border-[#3D6A96]/30 bg-[#EAF2FA] text-[#3D6A96]"
              }`}
            >
              {note.sealLabel}
            </motion.span>

            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#3D6A96]">
                {isOpen ? "Opened note" : "Sealed envelope"}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-snug text-[#122336]">
                {note.prompt}
              </h3>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              isOpen
                ? "border-[#3D6A96]/25 text-[#3D6A96] hover:bg-[#EAF2FA]"
                : "border-[#3D6A96]/25 text-[#3D6A96]"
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
                  : { opacity: 0, height: 0, y: -8 }
              }
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -4 }
              }
              transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
              className="overflow-hidden"
            >
              <div className="border-t border-[#3D6A96]/14 px-6 pt-5 pb-7 sm:px-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[#3D6A96]">
                  {note.title}
                </p>
                <p className="mt-3 text-base leading-[1.85] text-[#354C63]">
                  {note.message}
                </p>
                <p className="mt-5 font-hand text-2xl text-[#3D6A96]">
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
