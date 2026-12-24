"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { finalChapter } from "@/data/final";
import { siteConfig } from "@/data/site-config";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion";

export function FinalSection() {
  const [revealed, setRevealed] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="future"
      aria-labelledby="future-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <div className="safe-px mx-auto max-w-[76rem]">
        {/* Future Memories Editorial Prelude */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                {finalChapter.sectionLabel}
              </p>
            </AnimatedSection>

            <SplitTextReveal
              as="h2"
              lines={["And this is only our", "first little chapter."]}
              italicLineIndices={[1]}
              className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
              lineClassName="last:text-[#3D6A96]"
            />

            <AnimatedSection delay={0.15}>
              <p
                id="future-heading"
                className="mt-6 text-base leading-[1.8] text-[#354C63] sm:text-lg"
              >
                {finalChapter.supportingText}
              </p>
            </AnimatedSection>

            {/* Future memories list */}
            <AnimatedSection delay={0.22} className="mt-10">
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

          {/* Final Favorite Photograph */}
          <AnimatedSection variant="mask" className="lg:col-span-6 lg:pt-8">
            <figure className="border border-[#3D6A96]/14 bg-[#FDFEFF] p-3 shadow-[var(--shadow-print)] sm:p-4">
              <ParallaxImage speed={8} className="aspect-[3/2] w-full">
                <SafeImage
                  src={siteConfig.finalImage}
                  alt="Our favorite final photograph together"
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  focalPoint={siteConfig.finalImageFocalPoint}
                  className="object-cover"
                />
              </ParallaxImage>
              <figcaption className="mt-3 flex items-center justify-between px-1">
                <span className="font-hand text-xl text-[#3D6A96]">
                  still my favorite person to look forward to.
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#597087]">
                  Our Little Infinity
                </span>
              </figcaption>
            </figure>
          </AnimatedSection>
        </div>

        {/* Final Reveal Interaction */}
        <div className="mt-16 border-t border-[#3D6A96]/16 pt-14 text-center sm:mt-20">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-3 rounded-full border border-[#3D6A96] bg-[#3D6A96] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FDFEFF] shadow-[var(--shadow-envelope)] transition-all duration-300 hover:border-[#122336] hover:bg-[#122336]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>{finalChapter.revealButtonLabel}</span>
            </button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: MOTION_EASE.editorial }}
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
