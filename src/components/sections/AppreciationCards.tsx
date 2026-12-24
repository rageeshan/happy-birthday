"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { appreciationNotes } from "@/data/appreciation";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

export function AppreciationCards() {
  const [openIds, setOpenIds] = useState<string[]>([
    appreciationNotes[0]?.id ?? "",
  ]);
  const prefersReduced = useReducedMotion();

  const toggleCard = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="little-things"
      aria-labelledby="little-things-heading"
      className="mist-surface relative overflow-hidden py-[var(--section-py)]"
    >
      <div className="safe-px mx-auto max-w-[76rem]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#3D6A96]/16 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                Chapter 05 &mdash; Appreciation
              </p>
            </AnimatedSection>

            <SplitTextReveal
              as="h2"
              lines={["It's the little things", "about you."]}
              italicLineIndices={[1]}
              className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
              lineClassName="last:text-[#3D6A96]"
            />
          </div>

          <AnimatedSection delay={0.15} className="max-w-xs md:text-right">
            <p
              id="little-things-heading"
              className="text-sm leading-relaxed text-[#354C63]"
            >
              Tap any folded note to unfold what I notice and love most about
              you.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 lg:gap-6">
          {appreciationNotes.map((note, idx) => {
            const isOpen = openIds.includes(note.id);
            const subtleTilt =
              !prefersReduced && !isOpen
                ? idx % 2 === 0
                  ? "lg:hover:-rotate-[0.6deg]"
                  : "lg:hover:rotate-[0.6deg]"
                : "";

            return (
              <motion.div
                key={note.id}
                layout={!prefersReduced}
                transition={MOTION_SPRING.gentle}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                className={`border transition-colors duration-300 ${subtleTilt} ${
                  isOpen
                    ? "border-[#3D6A96]/35 bg-[#FDFEFF] shadow-[var(--shadow-envelope)]"
                    : "border-[#3D6A96]/16 bg-[#F7FAFD]/85 hover:border-[#3D6A96]/32"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(note.id)}
                  aria-expanded={isOpen}
                  aria-controls={`appreciation-panel-${note.id}`}
                  className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D6A96]">
                        {note.number}
                      </span>
                      {note.handwrittenTag && (
                        <span className="font-hand text-lg text-[#3D6A96]">
                          {note.handwrittenTag}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl leading-snug text-[#122336]">
                      {note.shortTitle}
                    </h3>

                    {!isOpen && (
                      <p className="mt-2 text-sm text-[#597087]">
                        {note.previewLine}
                      </p>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#3D6A96] bg-[#3D6A96] text-[#FDFEFF]"
                        : "border-[#3D6A96]/25 text-[#3D6A96]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`appreciation-panel-${note.id}`}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#3D6A96]/14 px-6 pt-4 pb-7 sm:px-7">
                        <p className="text-sm leading-[1.85] text-[#354C63] sm:text-base">
                          {note.fullNote}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
