"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timelineMilestones } from "@/data/timeline";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { RelationshipCounter } from "@/components/interactions/RelationshipCounter";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="story-timeline"
      aria-labelledby="timeline-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <div className="safe-px mx-auto max-w-[76rem]">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection variant="fade">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
              Chapter 04 &mdash; Our Story So Far
            </p>
          </AnimatedSection>

          <SplitTextReveal
            as="h2"
            lines={["From the first chapter", "to today."]}
            italicLineIndices={[1]}
            className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
            lineClassName="last:text-[#3D6A96]"
          />

          <AnimatedSection delay={0.15}>
            <p
              id="timeline-heading"
              className="mt-5 text-sm leading-relaxed text-[#354C63] sm:text-base"
            >
              Every little step that brought us to right here.
            </p>
          </AnimatedSection>
        </div>

        {/* Subtle Relationship Counter or Fallback */}
        <AnimatedSection delay={0.2}>
          <RelationshipCounter />
        </AnimatedSection>

        {/* Animated Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16 sm:mt-20">
          {/* Background guide rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[1px] bg-[#3D6A96]/18 lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* Animated progress line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[1.5px] origin-top bg-gradient-to-b from-[#9EC1E3] via-[#3D6A96] to-[#122336] lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-16 sm:space-y-24">
            {timelineMilestones.map((milestone, idx) => (
              <TimelineItem
                key={milestone.id}
                milestone={milestone}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
