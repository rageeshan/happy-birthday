"use client";

import React, { useEffect, useRef, useState } from "react";
import { MailOpen, Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { loveLetter } from "@/data/letter";
import { siteConfig } from "@/data/site-config";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";

type LetterStage = "sealed" | "unfolding" | "open";

export function LoveLetter() {
  const [stage, setStage] = useState<LetterStage>("sealed");
  const prefersReduced = useReducedMotion();
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const foldButtonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  const resolvedSignature =
    loveLetter.signature.includes("[") && !siteConfig.boyfriendName.includes("[")
      ? siteConfig.boyfriendName
      : loveLetter.signature;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (stage !== "open") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStage("sealed");
        window.setTimeout(() => openButtonRef.current?.focus(), 40);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage]);

  const handleOpenLetter = () => {
    if (stage !== "sealed") return;
    if (prefersReduced) {
      setStage("open");
      window.setTimeout(() => foldButtonRef.current?.focus(), 40);
      return;
    }

    // Multi-stage theatrical opening: flap opens -> sheet rises -> full letter settles
    setStage("unfolding");
    timerRef.current = window.setTimeout(() => {
      setStage("open");
      window.setTimeout(() => foldButtonRef.current?.focus(), 60);
    }, 780);
  };

  const handleCloseLetter = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStage("sealed");
    window.setTimeout(() => openButtonRef.current?.focus(), 40);
  };

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="sky-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <Atmosphere variant="twilight" />

      <div className="safe-px relative z-10 mx-auto max-w-[54rem]">
        <div className="mx-auto max-w-xl text-center">
          <AnimatedSection variant="fade">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
              {loveLetter.sectionLabel}
            </p>
          </AnimatedSection>

          <KineticHeading
            as="h2"
            mode="chars"
            lines={["Something I wanted", "you to know."]}
            italicLineIndices={[1]}
            italicClassName="italic text-[#3D6A96]"
            className="font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#122336]"
          />
          <span id="letter-heading" className="sr-only">
            {loveLetter.heading}
          </span>
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            {stage !== "open" ? (
              <motion.div
                key="sealed-envelope"
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                transition={{ duration: 0.5, ease: MOTION_EASE.editorial }}
                className="relative mx-auto max-w-lg"
              >
                {/* Rising inner letter preview during unfolding stage */}
                <motion.div
                  aria-hidden="true"
                  initial={{ y: 20, opacity: 0 }}
                  animate={
                    stage === "unfolding"
                      ? { y: -38, opacity: 1 }
                      : { y: 20, opacity: 0 }
                  }
                  transition={{ duration: 0.65, ease: MOTION_EASE.editorial }}
                  className="pointer-events-none absolute inset-x-6 top-2 z-0 rounded-t-[6px] border border-[#3D6A96]/20 bg-[#FDFEFF] px-6 py-6 shadow-md"
                >
                  <p className="font-display text-lg italic text-[#3D6A96]">
                    {loveLetter.salutation}
                  </p>
                </motion.div>

                <button
                  ref={openButtonRef}
                  type="button"
                  data-cursor="OPEN LETTER"
                  onClick={handleOpenLetter}
                  className="group relative z-10 flex w-full flex-col items-center overflow-hidden rounded-[10px] border border-[#3D6A96]/25 bg-[#FDFEFF] px-8 py-14 text-center text-[#122336] shadow-[var(--shadow-paper)] transition-transform duration-500 hover:-translate-y-1 sm:px-12 sm:py-16"
                >
                  {/* 3D Animated Envelope Flap */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      stage === "unfolding" && !prefersReduced
                        ? { rotateX: 180, opacity: 0.25 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.52, ease: MOTION_EASE.editorial }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#C7DCF0]/65 to-[#EAF2FA]/30"
                    style={{
                      transformOrigin: "top center",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  />

                  {/* Wax seal */}
                  <motion.span
                    whileHover={prefersReduced ? undefined : { scale: 1.09 }}
                    animate={
                      stage === "unfolding" && !prefersReduced
                        ? { scale: 0.85, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={MOTION_SPRING.tactile}
                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#3D6A96] text-[#FDFEFF] shadow-md"
                  >
                    <Heart className="h-5 w-5 fill-current" />
                  </motion.span>

                  <p className="mt-7 font-hand text-2xl text-[#3D6A96]">
                    For{" "}
                    {siteConfig.girlfriendName.includes("[")
                      ? "you"
                      : siteConfig.girlfriendName}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#3D6A96]/30 px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#122336] transition-colors group-hover:border-[#3D6A96] group-hover:bg-[#3D6A96] group-hover:text-[#FDFEFF]">
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>{loveLetter.envelopePrompt}</span>
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 30, clipPath: "inset(12% 0% 0% 0%)" }
                }
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.72, ease: MOTION_EASE.editorial }}
                className="relative mx-auto rounded-[6px] border border-[#3D6A96]/22 bg-[#FDFEFF] px-7 py-10 text-[#122336] shadow-[var(--shadow-paper)] sm:px-14 sm:py-16"
              >
                <div className="mb-8 flex items-center justify-between border-b border-[#3D6A96]/15 pb-4">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#3D6A96]">
                    A Personal Letter
                  </span>
                  <MagneticButton
                    ref={foldButtonRef}
                    cursorLabel="FOLD"
                    onClick={handleCloseLetter}
                    className="text-[11px] uppercase tracking-[0.2em] text-[#597087] transition-colors hover:text-[#122336]"
                  >
                    Fold letter
                  </MagneticButton>
                </div>

                <p className="font-display text-2xl italic text-[#3D6A96] sm:text-3xl">
                  {loveLetter.salutation}
                </p>

                <div className="mt-7 space-y-5">
                  {loveLetter.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: prefersReduced ? 0 : 0.08 + index * 0.07,
                        ease: MOTION_EASE.out,
                      }}
                      className="font-display text-[1.28rem] leading-[1.72] text-[#122336] sm:text-[1.42rem]"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReduced ? 0 : 0.55,
                    ease: MOTION_EASE.out,
                  }}
                  className="mt-10 border-t border-[#3D6A96]/15 pt-7"
                >
                  <p className="font-display text-xl italic text-[#354C63]">
                    {loveLetter.closing}
                  </p>
                  <p className="mt-2 font-hand text-3xl text-[#3D6A96]">
                    {resolvedSignature}
                  </p>
                  {loveLetter.postscript && (
                    <p className="mt-6 text-xs tracking-[0.06em] text-[#597087]">
                      {loveLetter.postscript}
                    </p>
                  )}
                </motion.div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
