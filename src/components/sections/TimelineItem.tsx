"use client";

import React, { useEffect, useRef } from "react";
import type { TimelineMilestone } from "@/types/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { MaskedReveal } from "@/components/animations/MaskedReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

interface TimelineItemProps {
  milestone: TimelineMilestone;
  index: number;
}

export function TimelineItem({ milestone, index }: TimelineItemProps) {
  const prefersReduced = useReducedMotion();
  const rowRef = useRef<HTMLElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 === 1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: "top 78%",
          end: "top 40%",
          toggleActions: "play none none reverse",
        },
      });

      if (dotRef.current) {
        tl.fromTo(
          dotRef.current,
          { scale: 0.7, borderColor: "rgba(61,106,150,0.35)" },
          {
            scale: 1.25,
            borderColor: "#3D6A96",
            duration: 0.45,
            ease: "cinematic",
          },
          0
        );
      }

      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          { opacity: 0.35, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "cinematic" },
          0.05
        );
      }
    }, rowRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <article ref={rowRef} className="relative pl-8 sm:pl-10 lg:pl-0">
      {/* Active milestone node dot */}
      <span
        ref={dotRef}
        aria-hidden="true"
        className="absolute top-3 left-0 flex h-4 w-4 -translate-x-[7px] items-center justify-center rounded-full border border-[#3D6A96]/60 bg-[#F7FAFD] shadow-sm lg:left-1/2 lg:-translate-x-1/2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#3D6A96]" />
      </span>

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Text column */}
        <div
          ref={textRef}
          className={`lg:col-span-5 ${
            isReversed
              ? "lg:col-start-8 lg:text-left"
              : "lg:col-start-1 lg:text-right"
          }`}
        >
          <div
            className={`flex flex-wrap items-center gap-3 ${
              isReversed ? "lg:justify-start" : "lg:justify-end"
            }`}
          >
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#3D6A96]">
              {milestone.chapter}
            </span>
            <span className="h-[1px] w-6 bg-[#3D6A96]/35" />
            <span className="text-xs tracking-[0.1em] text-[#597087]">
              {milestone.dateLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-[#122336] sm:text-3xl">
            {milestone.title}
          </h3>

          <p className="mt-3 text-sm leading-[1.8] text-[#354C63] sm:text-base">
            {milestone.description}
          </p>

          {milestone.annotation && (
            <p className="mt-4 font-hand text-xl text-[#3D6A96]">
              {milestone.annotation}
            </p>
          )}
        </div>

        {/* Image column */}
        <div
          className={`lg:col-span-5 ${
            isReversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8"
          }`}
        >
          <div className="mx-auto max-w-sm overflow-hidden border border-[#3D6A96]/15 bg-[#FDFEFF] p-2 shadow-[var(--shadow-print)]">
            <MaskedReveal
              styleType={isReversed ? "diagonal" : "vertical"}
              scaleFrom={1.13}
              className="aspect-[4/5] w-full"
            >
              <SafeImage
                src={milestone.image}
                alt={milestone.alt}
                fill
                sizes="(max-width: 1024px) 86vw, 36vw"
                focalPoint={milestone.focalPoint || "50% 40%"}
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </MaskedReveal>
          </div>
        </div>
      </div>
    </article>
  );
}
