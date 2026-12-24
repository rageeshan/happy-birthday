"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memories } from "@/data/memories";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MemoryCard } from "@/components/gallery/MemoryCard";
import { MemoryDialog } from "@/components/gallery/MemoryDialog";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial asymmetric slot pattern that repeats cleanly for any number of memories.
 */
function getEditorialSlotClasses(index: number): string {
  const slot = index % 5;
  switch (slot) {
    case 0:
      return "lg:col-span-7 lg:col-start-1";
    case 1:
      return "lg:col-span-4 lg:col-start-9 lg:mt-24 gallery-drift-up";
    case 2:
      return "lg:col-span-10 lg:col-start-2";
    case 3:
      return "lg:col-span-5 lg:col-start-1 gallery-drift-up";
    case 4:
    default:
      return "lg:col-span-6 lg:col-start-7 lg:mt-14";
  }
}

export function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const driftEls = section.querySelectorAll<HTMLElement>(".gallery-drift-up");
      driftEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, prefersReduced]);

  const handleSelect = useCallback(
    (index: number, triggerEl: HTMLButtonElement) => {
      lastTriggerRef.current = triggerEl;
      setSelectedIndex(index);
    },
    []
  );

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="memories"
      aria-labelledby="memories-heading"
      className="mist-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <div className="safe-px mx-auto max-w-[76rem]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#3D6A96]/16 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                Chapter 03 &mdash; Memory Album
              </p>
            </AnimatedSection>

            <SplitTextReveal
              as="h2"
              lines={["The little moments", "I keep coming back to."]}
              italicLineIndices={[1]}
              className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#122336]"
              lineClassName="last:text-[#3D6A96]"
            />
          </div>

          <AnimatedSection delay={0.15} className="max-w-xs md:text-right">
            <p id="memories-heading" className="text-sm leading-relaxed text-[#354C63]">
              Tap any photograph to open the memory, read the note behind it, and
              step through the frames.
            </p>
            <p className="mt-2 font-hand text-xl text-[#3D6A96]">
              {String(memories.length).padStart(2, "0")} kept frames
            </p>
          </AnimatedSection>
        </div>

        {/* Curated Editorial Photo Essay */}
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
          {memories.map((memory, index) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              index={index}
              onSelect={handleSelect}
              className={getEditorialSlotClasses(index)}
            />
          ))}
        </div>
      </div>

      <MemoryDialog
        memories={memories}
        activeIndex={selectedIndex}
        onClose={handleClose}
        onChangeIndex={setSelectedIndex}
      />
    </section>
  );
}
