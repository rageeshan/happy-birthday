"use client";

import React, { useEffect, useRef, useState } from "react";
import { openWhenNotes } from "@/data/open-when";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { Envelope } from "@/components/interactions/Envelope";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

export function OpenWhenNotes() {
  const [openId, setOpenId] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || prefersReduced) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const items = stack.querySelectorAll<HTMLElement>(".open-when-item");
      gsap.from(items, {
        opacity: 0,
        y: 32,
        duration: 0.85,
        stagger: 0.1,
        ease: "cinematic",
        scrollTrigger: {
          trigger: stack,
          start: "top 82%",
          once: true,
        },
      });
    }, stackRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="open-when"
      aria-labelledby="open-when-heading"
      className="sky-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <div className="safe-px mx-auto max-w-[60rem]">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection variant="fade">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
              Chapter 06 &mdash; Keepsake Envelopes
            </p>
          </AnimatedSection>

          <KineticHeading
            as="h2"
            mode="chars"
            lines={["Open when you", "need a smile."]}
            italicLineIndices={[1]}
            italicClassName="italic text-[#3D6A96]"
            className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
          />

          <AnimatedSection delay={0.15}>
            <p
              id="open-when-heading"
              className="mt-5 text-sm leading-relaxed text-[#354C63] sm:text-base"
            >
              Little notes saved here for later &mdash; long after today,
              whenever you want to open one.
            </p>
          </AnimatedSection>
        </div>

        <div ref={stackRef} className="mt-14 space-y-4">
          {openWhenNotes.map((note) => (
            <div key={note.id} className="open-when-item">
              <Envelope
                note={note}
                isOpen={openId === note.id}
                onToggle={() =>
                  setOpenId((prev) => (prev === note.id ? null : note.id))
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
