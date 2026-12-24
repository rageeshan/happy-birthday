"use client";

import React, { useState } from "react";
import { openWhenNotes } from "@/data/open-when";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { Envelope } from "@/components/interactions/Envelope";

export function OpenWhenNotes() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="open-when"
      aria-labelledby="open-when-heading"
      className="wine-surface relative overflow-hidden py-[var(--section-py)] text-[#FFF7F0]"
    >
      <div className="safe-px mx-auto max-w-[60rem]">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection variant="fade">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#E9D5B5]">
              Chapter 06 &mdash; Keepsake Envelopes
            </p>
          </AnimatedSection>

          <SplitTextReveal
            as="h2"
            lines={["Open when you", "need a smile."]}
            italicLineIndices={[1]}
            className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#FFF7F0]"
            lineClassName="last:text-[#E9D5B5]"
          />

          <AnimatedSection delay={0.15}>
            <p
              id="open-when-heading"
              className="mt-5 text-sm leading-relaxed text-[#B8A5AA] sm:text-base"
            >
              Little notes saved here for later &mdash; long after today,
              whenever you want to open one.
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-14 space-y-4">
          {openWhenNotes.map((note) => (
            <Envelope
              key={note.id}
              note={note}
              isOpen={openId === note.id}
              onToggle={() =>
                setOpenId((prev) => (prev === note.id ? null : note.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
