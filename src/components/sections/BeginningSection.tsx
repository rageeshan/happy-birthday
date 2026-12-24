"use client";

import React from "react";
import { beginningStory } from "@/data/story";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { SafeImage } from "@/components/ui/SafeImage";

export function BeginningSection() {
  return (
    <section
      id="beginning"
      aria-labelledby="beginning-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)]"
    >
      <div className="safe-px mx-auto max-w-[76rem]">
        {/* Section header row */}
        <AnimatedSection
          variant="fade"
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#3D6A96]/15 pb-5"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
            {beginningStory.chapterLabel}
          </span>
          <span className="rounded-full border border-[#3D6A96]/22 bg-[#EAF2FA] px-3.5 py-1 text-xs tracking-[0.12em] text-[#354C63]">
            {beginningStory.dateLabel}
          </span>
        </AnimatedSection>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <div className="lg:col-span-5 lg:pt-6">
            <SplitTextReveal
              as="h2"
              lines={["Every beautiful story", "starts somewhere."]}
              italicLineIndices={[1]}
              className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
              lineClassName="last:text-[#3D6A96]"
            />

            <AnimatedSection delay={0.15} className="mt-6">
              <p
                id="beginning-heading"
                className="font-display text-xl italic leading-relaxed text-[#354C63] sm:text-2xl"
              >
                {beginningStory.supportingCopy}
              </p>
            </AnimatedSection>

            <div className="editorial-rule-dark my-8" />

            <AnimatedSection delay={0.25} className="space-y-5">
              {beginningStory.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-[#354C63]"
                >
                  {paragraph}
                </p>
              ))}
            </AnimatedSection>

            <AnimatedSection delay={0.35} className="mt-8">
              <p className="inline-block -rotate-1 font-hand text-2xl text-[#3D6A96]">
                &mdash; {beginningStory.handwrittenMarginNote}
              </p>
            </AnimatedSection>
          </div>

          {/* Asymmetric Editorial Photo Composition */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-2xl pb-12 sm:pb-20">
              {/* Primary large portrait frame */}
              <AnimatedSection
                variant="mask"
                className="relative ml-auto w-[88%] sm:w-[78%]"
              >
                <figure className="border border-[#3D6A96]/12 bg-[#FDFEFF] p-2.5 shadow-[var(--shadow-print)] sm:p-3.5">
                  <ParallaxImage speed={8} className="aspect-[4/5] w-full">
                    <SafeImage
                      src={beginningStory.primaryImage.src}
                      alt={beginningStory.primaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 88vw, 42vw"
                      focalPoint={beginningStory.primaryImage.focalPoint}
                      className="object-cover"
                    />
                  </ParallaxImage>
                  {beginningStory.primaryImage.caption && (
                    <figcaption className="mt-2.5 flex items-center justify-between px-1 text-xs text-[#597087]">
                      <span className="font-hand text-base text-[#3D6A96]">
                        {beginningStory.primaryImage.caption}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.16em]">
                        01
                      </span>
                    </figcaption>
                  )}
                </figure>
              </AnimatedSection>

              {/* Secondary overlapping print 1 */}
              <AnimatedSection
                delay={0.18}
                className="relative z-10 -mt-20 w-[56%] sm:-mt-32 sm:w-[46%]"
              >
                <figure className="-rotate-2 border border-[#3D6A96]/12 bg-[#FDFEFF] p-2 shadow-[var(--shadow-print)] transition-transform duration-500 hover:rotate-0 sm:p-2.5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <SafeImage
                      src={beginningStory.secondaryImages[0].src}
                      alt={beginningStory.secondaryImages[0].alt}
                      fill
                      sizes="(max-width: 1024px) 52vw, 24vw"
                      focalPoint={beginningStory.secondaryImages[0].focalPoint}
                      className="object-cover"
                    />
                  </div>
                  {beginningStory.secondaryImages[0].caption && (
                    <figcaption className="mt-2 px-1 font-hand text-base text-[#354C63]">
                      {beginningStory.secondaryImages[0].caption}
                    </figcaption>
                  )}
                </figure>
              </AnimatedSection>

              {/* Secondary overlapping print 2 */}
              <AnimatedSection
                delay={0.28}
                className="relative z-20 ml-auto -mt-16 w-[60%] sm:-mt-28 sm:mr-6 sm:w-[48%]"
              >
                <figure className="rotate-2 border border-[#3D6A96]/12 bg-[#FDFEFF] p-2 shadow-[var(--shadow-print)] transition-transform duration-500 hover:rotate-0 sm:p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={beginningStory.secondaryImages[1].src}
                      alt={beginningStory.secondaryImages[1].alt}
                      fill
                      sizes="(max-width: 1024px) 55vw, 25vw"
                      focalPoint={beginningStory.secondaryImages[1].focalPoint}
                      className="object-cover"
                    />
                  </div>
                  {beginningStory.secondaryImages[1].caption && (
                    <figcaption className="mt-2 px-1 font-hand text-base text-[#354C63]">
                      {beginningStory.secondaryImages[1].caption}
                    </figcaption>
                  )}
                </figure>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
