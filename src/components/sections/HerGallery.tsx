"use client";

import React, { useEffect, useRef } from "react";
import { herPhotos } from "@/data/her-photos";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import {
  MaskedReveal,
  type MaskRevealStyle,
} from "@/components/animations/MaskedReveal";
import { RelationshipCounter } from "@/components/interactions/RelationshipCounter";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

const MASK_CYCLE: MaskRevealStyle[] = [
  "vertical",
  "diagonal",
  "iris",
  "horizontal",
  "circle",
];

function getPortraitSlotClasses(index: number): string {
  const slot = index % 10;
  switch (slot) {
    case 0:
      return "lg:col-span-5 lg:col-start-1 her-layer-slow";
    case 1:
      return "lg:col-span-4 lg:col-start-8 lg:mt-16 her-layer-fast";
    case 2:
      return "lg:col-span-4 lg:col-start-2 her-layer-fast";
    case 3:
      return "lg:col-span-5 lg:col-start-7 lg:mt-12 her-layer-slow";
    case 4:
      return "lg:col-span-5 lg:col-start-1 her-layer-slow";
    case 5:
      return "lg:col-span-4 lg:col-start-8 lg:mt-20 her-layer-fast";
    case 6:
      return "lg:col-span-4 lg:col-start-2 her-layer-fast";
    case 7:
      return "lg:col-span-5 lg:col-start-7 lg:mt-10 her-layer-slow";
    case 8:
      return "lg:col-span-5 lg:col-start-1 her-layer-slow";
    case 9:
    default:
      return "lg:col-span-4 lg:col-start-8 lg:mt-16 her-layer-fast";
  }
}

export function HerGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -6 },
          {
            xPercent: 6,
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

      mm.add("(min-width: 1024px)", () => {
        section.querySelectorAll<HTMLElement>(".her-layer-slow").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18 },
            {
              y: -18,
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

        section.querySelectorAll<HTMLElement>(".her-layer-fast").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 38 },
            {
              y: -38,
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
      id="her-gallery"
      aria-labelledby="her-gallery-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      {/* Oversized subtle background typography */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-0 select-none whitespace-nowrap"
      >
        <span className="font-display text-[clamp(5rem,16vw,14rem)] font-light tracking-[0.1em] uppercase text-transparent [-webkit-text-stroke:1px_rgba(61,106,150,0.12)]">
          MY FAVORITE PERSON &middot; YOU
        </span>
      </div>

      <div className="safe-px relative z-10 mx-auto max-w-[76rem]">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection variant="fade">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
              Chapter 04 &mdash; Just You
            </p>
          </AnimatedSection>

          <KineticHeading
            as="h2"
            mode="chars"
            lines={["Ten frames of", "my favorite person."]}
            italicLineIndices={[1]}
            italicClassName="italic text-[#3D6A96]"
            className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
          />

          <AnimatedSection delay={0.15}>
            <p
              id="her-gallery-heading"
              className="mt-5 text-sm leading-relaxed text-[#354C63] sm:text-base"
            >
              A little collection of you &mdash; every smile and every quiet
              moment that makes my days brighter.
            </p>
          </AnimatedSection>
        </div>

        {/* Subtle Relationship Counter or Fallback */}
        <AnimatedSection delay={0.2}>
          <RelationshipCounter />
        </AnimatedSection>

        {/* 10 Portrait-Sized Image Holders */}
        <div className="mt-16 grid grid-cols-1 gap-y-12 sm:mt-20 sm:grid-cols-2 sm:gap-x-7 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16">
          {herPhotos.map((photo, idx) => {
            const maskType = MASK_CYCLE[idx % MASK_CYCLE.length] ?? "vertical";
            const tiltClass =
              idx % 2 === 0
                ? "lg:-rotate-[0.8deg] lg:hover:rotate-0"
                : "lg:rotate-[0.8deg] lg:hover:rotate-0";

            return (
              <article
                key={photo.id}
                className={getPortraitSlotClasses(idx)}
              >
                <figure
                  className={`border border-[#3D6A96]/16 bg-[#FDFEFF] p-3 pb-4 shadow-[var(--shadow-print)] transition-transform duration-500 sm:p-3.5 sm:pb-5 ${tiltClass}`}
                >
                  <MaskedReveal
                    styleType={maskType}
                    scaleFrom={1.13}
                    className="aspect-[4/5] w-full bg-[#EAF2FA]"
                  >
                    <SafeImage
                      src={photo.image}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 38vw"
                      focalPoint={photo.focalPoint || "50% 30%"}
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </MaskedReveal>

                  <figcaption className="mt-3.5 px-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl leading-snug text-[#122336] sm:text-2xl">
                        {photo.title}
                      </h3>
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.22em] text-[#597087]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {photo.note && (
                      <p className="mt-1 font-hand text-lg text-[#3D6A96]">
                        {photo.note}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
