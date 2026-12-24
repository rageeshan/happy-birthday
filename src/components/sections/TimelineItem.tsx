"use client";

import React from "react";
import { motion } from "motion/react";
import type { TimelineMilestone } from "@/types/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

interface TimelineItemProps {
  milestone: TimelineMilestone;
  index: number;
}

export function TimelineItem({ milestone, index }: TimelineItemProps) {
  const prefersReduced = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: MOTION_DURATION.slow,
        ease: MOTION_EASE.editorial,
      }}
      className="relative pl-8 sm:pl-10 lg:pl-0"
    >
      {/* Active milestone node dot */}
      <span
        aria-hidden="true"
        className="absolute top-3 left-0 flex h-4 w-4 -translate-x-[7px] items-center justify-center rounded-full border border-[#E9D5B5]/70 bg-[#160F13] lg:left-1/2 lg:-translate-x-1/2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D89BA8]" />
      </span>

      <div
        className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12`}
      >
        {/* Text column */}
        <div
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
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#E9D5B5]">
              {milestone.chapter}
            </span>
            <span className="h-[1px] w-6 bg-[#E9D5B5]/35" />
            <span className="text-xs tracking-[0.1em] text-[#B8A5AA]">
              {milestone.dateLabel}
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-[#FFF7F0] sm:text-3xl">
            {milestone.title}
          </h3>

          <p className="mt-3 text-sm leading-[1.8] text-[#B8A5AA] sm:text-base">
            {milestone.description}
          </p>

          {milestone.annotation && (
            <p className="mt-4 font-hand text-xl text-[#D89BA8]">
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
          <div className="overflow-hidden border border-[#E9D5B5]/14 bg-[#1B0D14] p-2 shadow-[var(--shadow-print)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SafeImage
                src={milestone.image}
                alt={milestone.alt}
                fill
                sizes="(max-width: 1024px) 86vw, 36vw"
                focalPoint={milestone.focalPoint || "50% 40%"}
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
