"use client";

import React, { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { finalChapter } from "@/data/final";
import { siteConfig } from "@/data/site-config";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { ScrollTextReveal } from "@/components/animations/ScrollTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";

export function FinalSection() {
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const photoFrameRef = useRef<HTMLDivElement>(null);
  const photoInnerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Expanding photographic finale as user scrolls toward the closing wish
      if (photoFrameRef.current && photoInnerRef.current) {
        mm.add("(min-width: 1024px)", () => {
          gsap.fromTo(
            photoFrameRef.current,
            { clipPath: "inset(10% 14% 10% 14% round 12px)", scale: 0.92 },
            {
              clipPath: "inset(0% 0% 0% 0% round 4px)",
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: photoFrameRef.current,
                start: "top 88%",
                end: "top 25%",
                scrub: 0.7,
              },
            }
          );

          gsap.fromTo(
            photoInnerRef.current,
            { scale: 1.14 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                trigger: photoFrameRef.current,
                start: "top 88%",
                end: "bottom 35%",
                scrub: 0.7,
              },
            }
          );
        });
      }

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -6, opacity: 0.3 },
          {
            xPercent: 6,
            opacity: 0.9,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom bottom",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="future"
      aria-labelledby="future-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      {/* Subtle drifting chapter watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 select-none whitespace-nowrap"
      >
        <span className="font-display text-[clamp(4.5rem,14vw,12rem)] font-light tracking-[0.1em] uppercase text-[#3D6A96]/10">
          CHAPTER ONE &middot; TO BE CONTINUED
        </span>
      </div>

      <div className="safe-px relative z-10 mx-auto max-w-[76rem]">
        {/* Future Memories Editorial Prelude */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                {finalChapter.sectionLabel}
              </p>
            </AnimatedSection>

            <KineticHeading
              as="h2"
              mode="chars"
              lines={["And this is only our", "first little chapter."]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
            />

            <div className="mt-6">
              <ScrollTextReveal
                id="future-heading"
                text={finalChapter.supportingText}
                className="text-base leading-[1.8] text-[#354C63] sm:text-lg"
              />
            </div>

            {/* Future memories list */}
            <AnimatedSection delay={0.2} className="mt-10">
              <p className="mb-4 text-xs uppercase tracking-[0.22em] text-[#3D6A96]">
                {finalChapter.futureIntro}
              </p>
              <ul className="divide-y divide-[#3D6A96]/15 border-y border-[#3D6A96]/15">
                {finalChapter.futureItems.map((item, idx) => (
                  <li key={item.id} className="py-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] tracking-[0.2em] text-[#3D6A96]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-xl text-[#122336]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#597087]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          {/* Final Expanding Photograph */}
          <div className="lg:col-span-6 lg:pt-8">
            <figure
              ref={photoFrameRef}
              className="mx-auto max-w-md border border-[#3D6A96]/14 bg-[#FDFEFF] p-3 shadow-[var(--shadow-paper)] will-change-transform sm:p-4 lg:ml-auto"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <div
                  ref={photoInnerRef}
                  className="h-full w-full will-change-transform"
                >
                  <SafeImage
                    src={siteConfig.finalImage}
                    alt="Our favorite final photograph together"
                    fill
                    sizes="(max-width: 1024px) 92vw, 45vw"
                    focalPoint={siteConfig.finalImageFocalPoint}
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1">
                <span className="font-hand text-xl text-[#3D6A96]">
                  still my favorite person to look forward to.
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#597087]">
                  Our Little Infinity
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Final Reveal Interaction */}
        <div className="mt-16 border-t border-[#3D6A96]/16 pt-14 text-center sm:mt-20">
          {!revealed ? (
            <MagneticButton
              cursorLabel="SURPRISE"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-3 rounded-full border border-[#3D6A96] bg-[#3D6A96] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FDFEFF] shadow-[var(--shadow-envelope)] transition-colors duration-300 hover:border-[#122336] hover:bg-[#122336]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>{finalChapter.revealButtonLabel}</span>
            </MagneticButton>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: MOTION_EASE.editorial }}
                className="mx-auto max-w-2xl"
              >
                <p className="font-display text-2xl italic leading-relaxed text-[#354C63] sm:text-3xl">
                  &ldquo;{finalChapter.finalRevealMessage}&rdquo;
                </p>

                <p className="mt-8 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-normal leading-tight text-[#122336]">
                  {finalChapter.finalWish}
                </p>

                <p className="mt-3 font-hand text-2xl text-[#3D6A96]">
                  {finalChapter.signatureLine}
                </p>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
