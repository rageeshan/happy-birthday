"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { SafeImage } from "@/components/ui/SafeImage";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export function CinematicHero() {
  const { scrollTo } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const bgTypeRef = useRef<HTMLDivElement>(null);
  const lineOneRef = useRef<HTMLDivElement>(null);
  const lineTwoRef = useRef<HTMLDivElement>(null);
  const phaseThreeRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const hasName =
    siteConfig.girlfriendName && !siteConfig.girlfriendName.includes("[");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Desktop: Pinned multi-phase cinematic transformation
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=145%",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
          },
        });

        // Phase 2: Full-bleed photograph contracts gently into a framed editorial plate
        tl.to(
          frameRef.current,
          {
            clipPath: "inset(8% 10% 10% 10% round 12px)",
            ease: "none",
            duration: 0.45,
          },
          0.08
        )
          .to(
            imageWrapRef.current,
            {
              scale: 1.12,
              yPercent: -4,
              ease: "none",
              duration: 0.9,
            },
            0
          )
          .to(
            scrollCueRef.current,
            {
              opacity: 0,
              y: -16,
              duration: 0.18,
              ease: "none",
            },
            0.05
          )
          // Headline lines split horizontally in opposite directions with depth
          .to(
            lineOneRef.current,
            {
              xPercent: -8,
              yPercent: -18,
              opacity: 0.15,
              duration: 0.45,
              ease: "none",
            },
            0.16
          )
          .to(
            lineTwoRef.current,
            {
              xPercent: 8,
              yPercent: -10,
              opacity: 0.15,
              duration: 0.45,
              ease: "none",
            },
            0.18
          )
          // Oversized background watermark drifts behind the contracting photo
          .fromTo(
            bgTypeRef.current,
            { xPercent: 12, opacity: 0 },
            { xPercent: -10, opacity: 0.9, duration: 0.55, ease: "none" },
            0.2
          )
          // Phase 3: New poetic line reveals over the transformed frame
          .fromTo(
            phaseThreeRef.current,
            { opacity: 0, y: 36, clipPath: "inset(20% 0% 20% 0%)" },
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.32,
              ease: "none",
            },
            0.46
          )
          // Phase 4: Release seamlessly toward Chapter 02
          .to(
            frameRef.current,
            {
              clipPath: "inset(14% 18% 16% 18% round 14px)",
              opacity: 0.85,
              duration: 0.22,
              ease: "none",
            },
            0.78
          );
      });

      // Mobile / Tablet: Non-pinned responsive scroll transformation
      mm.add("(max-width: 1023px)", () => {
        gsap.to(imageWrapRef.current, {
          scale: 1.09,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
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
      id="hero"
      aria-label="Opening scene"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F7FAFD] pt-24 pb-10 text-[#122336]"
    >
      {/* Oversized background watermark (visible as frame contracts on scroll) */}
      <div
        ref={bgTypeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center opacity-0"
      >
        <span className="font-display text-[clamp(4.5rem,14vw,12rem)] font-light tracking-[0.12em] uppercase text-[#3D6A96]/14 whitespace-nowrap">
          OUR LITTLE INFINITY
        </span>
      </div>

      {/* Clipped/Transforming Photo Frame Layer */}
      <div
        ref={frameRef}
        className="absolute inset-0 overflow-hidden will-change-[clip-path]"
        style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
      >
        <div
          ref={imageWrapRef}
          className="relative h-full w-full will-change-transform"
        >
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
        </div>

        {/* Airy light-blue mist overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#EAF2FA]/84 via-[#F7FAFD]/52 to-[#F7FAFD]/94"
        />
        <div
          aria-hidden="true"
          className="vignette-overlay pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 opacity-[0.025]"
        />
      </div>

      {/* Top editorial annotations */}
      <div className="safe-px relative z-10 mx-auto flex w-full max-w-[78rem] items-center justify-between pt-4 text-[11px] uppercase tracking-[0.26em] text-[#3D6A96]">
        <span className="font-hand text-lg tracking-normal text-[#3D6A96] normal-case sm:text-xl">
          Chapter 01 &mdash; Us.
        </span>
        {siteConfig.relationshipStartDate.trim() ? (
          <span className="hidden sm:inline text-[#354C63]">
            Since {siteConfig.relationshipStartDate.slice(0, 10)}
          </span>
        ) : (
          <span className="hidden sm:inline text-[#354C63]">
            {siteConfig.websiteName}
          </span>
        )}
      </div>

      {/* Main editorial centerpiece */}
      <div className="safe-px relative z-10 mx-auto my-auto w-full max-w-[78rem] py-12">
        <div className="max-w-3xl">
          <div ref={lineOneRef}>
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#3D6A96] sm:text-xs">
              {hasName
                ? `FOR MY FAVORITE PERSON, ${siteConfig.girlfriendName.toUpperCase()}`
                : "FOR MY FAVORITE PERSON"}
            </p>

            <KineticHeading
              as="h1"
              immediate
              mode="chars"
              delay={0.18}
              lines={["Almost two months.", "So many little moments."]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="font-display text-[clamp(2.75rem,7vw,5.75rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#122336]"
            />
          </div>

          <div ref={lineTwoRef}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#354C63] sm:text-lg">
              And somehow, every day with you has become something I look
              forward to.
            </p>
          </div>
        </div>

        {/* Phase 3 emergent poetic line (desktop pinned scroll transformation) */}
        <div
          ref={phaseThreeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-center px-8 text-center opacity-0 lg:flex"
        >
          <div className="max-w-xl rounded-full border border-[#3D6A96]/25 bg-[#F7FAFD]/88 px-8 py-5 shadow-[var(--shadow-envelope)] backdrop-blur-md">
            <p className="font-display text-2xl italic text-[#122336]">
              &ldquo;Every little moment with you means more than you know.&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollCueRef}
        className="safe-px relative z-10 mx-auto flex w-full max-w-[78rem] items-end justify-between"
      >
        <button
          type="button"
          onClick={() => scrollTo("#beginning", -16)}
          data-cursor="EXPLORE"
          className="group inline-flex items-center gap-3 text-left text-xs uppercase tracking-[0.24em] text-[#3D6A96] transition-colors hover:text-[#122336]"
        >
          <span className="animate-gentle-float inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3D6A96]/35 bg-[#FDFEFF]/78 backdrop-blur-sm transition-colors group-hover:border-[#3D6A96]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          <span>Scroll to direct our story</span>
        </button>

        <span className="hidden font-hand text-lg text-[#3D6A96] sm:inline">
          this little website is about us.
        </span>
      </div>
    </section>
  );
}
