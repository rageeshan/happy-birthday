"use client";

import React, { useEffect, useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { appreciationNotes } from "@/data/appreciation";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

export function AppreciationCards() {
  const [openIds, setOpenIds] = useState<string[]>([
    appreciationNotes[0]?.id ?? "",
  ]);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const slots = grid.querySelectorAll<HTMLElement>(".appreciation-slot");
      gsap.from(slots, {
        opacity: 0,
        y: 44,
        rotate: (i: number) => (i % 2 === 0 ? -3.2 : 3.2),
        duration: 0.9,
        stagger: 0.08,
        ease: "cinematic",
        scrollTrigger: {
          trigger: grid,
          start: "top 82%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReduced]);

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
      <Atmosphere variant="mist" />

      <div className="safe-px relative z-10 mx-auto max-w-[76rem]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#3D6A96]/16 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                Chapter 05 &mdash; Appreciation
              </p>
            </AnimatedSection>

            <KineticHeading
              as="h2"
              mode="chars"
              lines={["It's the little things", "about you."]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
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

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7"
        >
          {appreciationNotes.map((note, idx) => {
            const isOpen = openIds.includes(note.id);
            const restingAngle = !prefersReduced && !isOpen
              ? idx % 2 === 0
                ? -0.7
                : 0.7
              : 0;

            return (
              <div key={note.id} className="appreciation-slot">
                <motion.div
                  layout={!prefersReduced}
                  animate={{ rotate: restingAngle }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -4, rotate: 0, transition: MOTION_SPRING.tactile }
                  }
                  transition={MOTION_SPRING.gentle}
                  className={`relative border transition-colors duration-300 ${
                    isOpen
                      ? "border-[#3D6A96]/35 bg-[#FDFEFF] shadow-[var(--shadow-paper)]"
                      : "border-[#3D6A96]/16 bg-[#F7FAFD]/92 shadow-[var(--shadow-envelope)] hover:border-[#3D6A96]/36"
                  }`}
                >
                  {/* Subtle top paper fold crease */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-6 h-3 w-8 border-x border-b border-[#3D6A96]/12 bg-[#EAF2FA]/75"
                  />

                  <button
                    type="button"
                    data-cursor={isOpen ? "FOLD" : "READ"}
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
                        transition={{
                          duration: 0.38,
                          ease: MOTION_EASE.editorial,
                        }}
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
