"use client";

import React, { useEffect, useRef } from "react";
import { beginningStory } from "@/data/story";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { ScrollTextReveal } from "@/components/animations/ScrollTextReveal";
import { MaskedReveal } from "@/components/animations/MaskedReveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export function BeginningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const threadPathRef = useRef<SVGPathElement>(null);
  const detailOneRef = useRef<HTMLDivElement>(null);
  const detailTwoRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Background oversized typography drifts horizontally
      if (bgTextRef.current) {
        gsap.fromTo(
          bgTextRef.current,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      // Delicate SVG connecting thread draws across the photo cluster
      if (threadPathRef.current) {
        gsap.fromTo(
          threadPathRef.current,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      // Desktop staggered rotational/depth scroll settlement for overlapping prints
      mm.add("(min-width: 1024px)", () => {
        if (detailOneRef.current) {
          gsap.fromTo(
            detailOneRef.current,
            { y: 48, rotate: -6 },
            {
              y: -18,
              rotate: -2,
              ease: "none",
              scrollTrigger: {
                trigger: detailOneRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }

        if (detailTwoRef.current) {
          gsap.fromTo(
            detailTwoRef.current,
            { y: 72, rotate: 6 },
            {
              y: -26,
              rotate: 2,
              ease: "none",
              scrollTrigger: {
                trigger: detailTwoRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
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

  return (
    <section
      ref={sectionRef}
      id="beginning"
      aria-labelledby="beginning-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)]"
    >
      {/* Oversized decorative background typography */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-0 select-none whitespace-nowrap"
      >
        <span className="font-display text-[clamp(5rem,15vw,13rem)] font-light tracking-[0.08em] uppercase text-transparent [-webkit-text-stroke:1px_rgba(61,106,150,0.14)]">
          OUR STORY &middot; CHAPTER TWO
        </span>
      </div>

      <div className="safe-px relative z-10 mx-auto max-w-[76rem]">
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
            <KineticHeading
              as="h2"
              mode="chars"
              lines={["Every beautiful story", "starts somewhere."]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
            />

            <div className="mt-6">
              <ScrollTextReveal
                id="beginning-heading"
                text={beginningStory.supportingCopy}
                className="font-display text-xl italic leading-relaxed text-[#354C63] sm:text-2xl"
              />
            </div>

            <div className="editorial-rule-dark my-8" />

            <AnimatedSection delay={0.15} className="space-y-5">
              {beginningStory.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-[#354C63]"
                >
                  {paragraph}
                </p>
              ))}
            </AnimatedSection>

            <AnimatedSection delay={0.25} className="mt-8">
              <p className="inline-block -rotate-1 font-hand text-2xl text-[#3D6A96]">
                &mdash; {beginningStory.handwrittenMarginNote}
              </p>
            </AnimatedSection>
          </div>

          {/* Asymmetric Editorial Photo Stack */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-2xl pb-12 sm:pb-20">
              {/* Animated SVG connecting line */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 620"
                fill="none"
                className="pointer-events-none absolute -top-6 -left-6 z-0 h-full w-full opacity-55"
              >
                <path
                  ref={threadPathRef}
                  d="M 420 40 C 310 140, 120 180, 95 360 C 80 460, 240 520, 420 560"
                  stroke="#3D6A96"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
              </svg>

              {/* Primary large portrait frame */}
              <div className="relative z-10 ml-auto w-[88%] sm:w-[78%]">
                <figure className="border border-[#3D6A96]/14 bg-[#FDFEFF] p-2.5 shadow-[var(--shadow-print)] sm:p-3.5">
                  <MaskedReveal
                    styleType="iris"
                    scaleFrom={1.15}
                    className="aspect-[4/5] w-full"
                  >
                    <SafeImage
                      src={beginningStory.primaryImage.src}
                      alt={beginningStory.primaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 88vw, 42vw"
                      focalPoint={beginningStory.primaryImage.focalPoint}
                      className="object-cover"
                    />
                  </MaskedReveal>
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
              </div>

              {/* Secondary overlapping print 1 */}
              <div
                ref={detailOneRef}
                className="relative z-20 -mt-20 w-[56%] will-change-transform sm:-mt-32 sm:w-[46%]"
              >
                <figure className="-rotate-2 border border-[#3D6A96]/14 bg-[#FDFEFF] p-2 shadow-[var(--shadow-print)] transition-transform duration-500 hover:rotate-0 sm:p-2.5">
                  <MaskedReveal
                    styleType="diagonal"
                    scaleFrom={1.12}
                    className="aspect-[4/5] w-full"
                  >
                    <SafeImage
                      src={beginningStory.secondaryImages[0].src}
                      alt={beginningStory.secondaryImages[0].alt}
                      fill
                      sizes="(max-width: 1024px) 52vw, 24vw"
                      focalPoint={beginningStory.secondaryImages[0].focalPoint}
                      className="object-cover"
                    />
                  </MaskedReveal>
                  {beginningStory.secondaryImages[0].caption && (
                    <figcaption className="mt-2 px-1 font-hand text-base text-[#354C63]">
                      {beginningStory.secondaryImages[0].caption}
                    </figcaption>
                  )}
                </figure>
              </div>

              {/* Secondary overlapping print 2 */}
              <div
                ref={detailTwoRef}
                className="relative z-30 ml-auto -mt-16 w-[60%] will-change-transform sm:-mt-28 sm:mr-6 sm:w-[48%]"
              >
                <figure className="rotate-2 border border-[#3D6A96]/14 bg-[#FDFEFF] p-2 shadow-[var(--shadow-print)] transition-transform duration-500 hover:rotate-0 sm:p-2.5">
                  <MaskedReveal
                    styleType="horizontal"
                    scaleFrom={1.12}
                    className="aspect-[4/5] w-full"
                  >
                    <SafeImage
                      src={beginningStory.secondaryImages[1].src}
                      alt={beginningStory.secondaryImages[1].alt}
                      fill
                      sizes="(max-width: 1024px) 55vw, 25vw"
                      focalPoint={beginningStory.secondaryImages[1].focalPoint}
                      className="object-cover"
                    />
                  </MaskedReveal>
                  {beginningStory.secondaryImages[1].caption && (
                    <figcaption className="mt-2 px-1 font-hand text-base text-[#354C63]">
                      {beginningStory.secondaryImages[1].caption}
                    </figcaption>
                  )}
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
