"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { memories } from "@/data/memories";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { EditorialMarquee } from "@/components/animations/EditorialMarquee";
import { MemoryCard } from "@/components/gallery/MemoryCard";
import { MemoryDialog } from "@/components/gallery/MemoryDialog";
import { HorizontalMemories } from "@/components/sections/HorizontalMemories";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

/**
 * Editorial asymmetric slot pattern that repeats cleanly for any number of memories.
 */
function getEditorialSlotClasses(index: number): string {
  const slot = index % 5;
  switch (slot) {
    case 0:
      return "lg:col-span-7 lg:col-start-1";
    case 1:
      return "lg:col-span-4 lg:col-start-9 lg:mt-24";
    case 2:
      return "lg:col-span-10 lg:col-start-2";
    case 3:
      return "lg:col-span-5 lg:col-start-1";
    case 4:
    default:
      return "lg:col-span-6 lg:col-start-7 lg:mt-14";
  }
}

export function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bridgeWrapRef = useRef<HTMLDivElement>(null);
  const bridgeCaptionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const featuredFilmstrip = memories.slice(0, Math.min(6, memories.length));
  const bridgeMemory = memories[memories.length - 1] ?? memories[0];

  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        // Multi-depth vertical parallax layers across scrapbook frames
        section
          .querySelectorAll<HTMLElement>(".memory-layer-slow")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 22 },
              {
                y: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.7,
                },
              }
            );
          });

        section
          .querySelectorAll<HTMLElement>(".memory-layer-fast")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 46 },
              {
                y: -46,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.7,
                },
              }
            );
          });

        // Bridge photo expands from framed inset to near full-bleed into Timeline
        if (bridgeWrapRef.current) {
          gsap.fromTo(
            bridgeWrapRef.current,
            { clipPath: "inset(10% 18% 10% 18% round 14px)", scale: 0.94 },
            {
              clipPath: "inset(0% 0% 0% 0% round 6px)",
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: bridgeWrapRef.current,
                start: "top 85%",
                end: "top 20%",
                scrub: 0.7,
              },
            }
          );
        }

        if (bridgeCaptionRef.current) {
          gsap.fromTo(
            bridgeCaptionRef.current,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: bridgeWrapRef.current,
                start: "top 55%",
                end: "top 25%",
                scrub: 0.5,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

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
    <>
      <section
        ref={sectionRef}
        id="memories"
        aria-labelledby="memories-heading"
        className="mist-surface relative overflow-hidden pt-[var(--section-py)] pb-16 text-[#122336]"
      >
        <div className="safe-px mx-auto max-w-[76rem]">
          {/* Section Header */}
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#3D6A96]/16 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <AnimatedSection variant="fade">
                <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                  Chapter 03 &mdash; Memory Wall
                </p>
              </AnimatedSection>

              <KineticHeading
                as="h2"
                mode="chars"
                lines={["The little moments", "I keep coming back to."]}
                italicLineIndices={[1]}
                italicClassName="italic text-[#3D6A96]"
                className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#122336]"
              />
            </div>

            <AnimatedSection delay={0.15} className="max-w-xs md:text-right">
              <p
                id="memories-heading"
                className="text-sm leading-relaxed text-[#354C63]"
              >
                Tap any photograph to step inside the memory, read the note
                behind it, and move frame by frame.
              </p>
              <p className="mt-2 font-hand text-xl text-[#3D6A96]">
                {String(memories.length).padStart(2, "0")} kept frames
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll-driven editorial marquee divider */}
        <EditorialMarquee
          items={["LITTLE MOMENTS", "BIG FEELINGS", "OUR STORY", "OUR MEMORIES"]}
          outlined
          className="mb-12"
        />

        {/* Curated Multi-Depth Scrapbook Memory Wall */}
        <div className="safe-px mx-auto max-w-[76rem]">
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

        {/* Expanding Scroll Bridge Photograph leading into Filmstrip & Timeline */}
        {bridgeMemory && (
          <div className="safe-px mx-auto mt-20 max-w-[78rem] lg:mt-28">
            <div
              ref={bridgeWrapRef}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#DCE9F7] shadow-[var(--shadow-paper)] will-change-transform"
            >
              <SafeImage
                src={bridgeMemory.image}
                alt={bridgeMemory.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 85vw"
                focalPoint={bridgeMemory.focalPoint || "50% 40%"}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#122336]/65 via-[#122336]/15 to-transparent"
              />
              <div
                ref={bridgeCaptionRef}
                className="absolute inset-x-0 bottom-0 p-6 text-[#FDFEFF] sm:p-10"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C7DCF0]">
                  Still unfolding
                </p>
                <p className="mt-2 max-w-xl font-display text-2xl italic sm:text-4xl">
                  &ldquo;Some stories are written. Ours is still being lived.&rdquo;
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Pinned Desktop Horizontal Filmstrip Storytelling Section */}
      <HorizontalMemories
        items={featuredFilmstrip}
        onSelectMemory={handleSelect}
      />

      <MemoryDialog
        memories={memories}
        activeIndex={selectedIndex}
        onClose={handleClose}
        onChangeIndex={setSelectedIndex}
      />
    </>
  );
}
