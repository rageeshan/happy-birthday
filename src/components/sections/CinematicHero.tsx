"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/data/site-config";
import { SafeImage } from "@/components/ui/SafeImage";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion";

export function CinematicHero() {
  const { scrollTo } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const hasName =
    siteConfig.girlfriendName &&
    !siteConfig.girlfriendName.includes("[");

  return (
    <section
      id="hero"
      aria-label="Opening scene"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#160F13] pt-24 pb-10 text-[#FFF7F0]"
    >
      {/* Background photograph with subtle desktop parallax */}
      <div className="absolute inset-0">
        <ParallaxImage speed={12} className="h-full w-full">
          <SafeImage
            src={siteConfig.heroImage}
            alt={`Hero photograph for ${siteConfig.websiteName}`}
            fill
            priority
            sizes="100vw"
            focalPoint={siteConfig.heroImageFocalPoint}
            fallbackLabel="Our Favorite Picture Together"
            className="object-cover"
          />
        </ParallaxImage>

        {/* Cinematic dark gradient & soft vignette for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#160F13]/75 via-[#160F13]/35 to-[#160F13]/92"
        />
        <div
          aria-hidden="true"
          className="vignette-overlay pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 opacity-[0.035]"
        />
      </div>

      {/* Top editorial annotations */}
      <div className="safe-px relative z-10 mx-auto flex w-full max-w-[78rem] items-center justify-between pt-4 text-[11px] uppercase tracking-[0.26em] text-[#E9D5B5]/85">
        <span className="font-hand text-lg tracking-normal text-[#F2CCD2] normal-case sm:text-xl">
          Chapter 01 &mdash; Us.
        </span>
        {siteConfig.relationshipStartDate.trim() ? (
          <span className="hidden sm:inline text-[#E9D5B5]/75">
            Since {siteConfig.relationshipStartDate.slice(0, 10)}
          </span>
        ) : (
          <span className="hidden sm:inline text-[#E9D5B5]/75">
            {siteConfig.websiteName}
          </span>
        )}
      </div>

      {/* Main editorial centerpiece */}
      <div className="safe-px relative z-10 mx-auto my-auto w-full max-w-[78rem] py-12">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: MOTION_EASE.out }}
            className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#E9D5B5] sm:text-xs"
          >
            {hasName
              ? `FOR MY FAVORITE PERSON, ${siteConfig.girlfriendName.toUpperCase()}`
              : "FOR MY FAVORITE PERSON"}
          </motion.p>

          <SplitTextReveal
            as="h1"
            immediate
            lines={["Almost two months.", "So many little moments."]}
            italicLineIndices={[1]}
            delay={0.2}
            className="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#FFF7F0]"
            lineClassName="last:text-[#E9D5B5]"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: MOTION_EASE.out }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#FFF7F0]/86 sm:text-lg"
          >
            And somehow, every day with you has become something I look forward
            to.
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="safe-px relative z-10 mx-auto flex w-full max-w-[78rem] items-end justify-between">
        <button
          type="button"
          onClick={() => scrollTo("#beginning", -16)}
          className="group inline-flex items-center gap-3 text-left text-xs uppercase tracking-[0.24em] text-[#E9D5B5]/85 transition-colors hover:text-[#FFF7F0]"
        >
          <span className="animate-gentle-float inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D5B5]/35 bg-[#160F13]/40 backdrop-blur-sm transition-colors group-hover:border-[#E9D5B5]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          <span>Scroll to begin</span>
        </button>

        <span className="hidden font-hand text-lg text-[#D89BA8]/85 sm:inline">
          this little website is about us.
        </span>
      </div>
    </section>
  );
}
