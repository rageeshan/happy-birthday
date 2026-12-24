"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  vRot: number;
}

const PARTICLE_COLORS = ["#E9D5B5", "#D89BA8", "#FFF7F0", "#F2CCD2"];

export function BirthdayCelebration() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hasTriggeredRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const launchParticles = useCallback(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = rect.width < 640 ? 36 : 56;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * rect.width,
      y: rect.height * (0.05 + Math.random() * 0.25),
      vx: (Math.random() - 0.5) * 1.4,
      vy: 0.7 + Math.random() * 1.6,
      size: 2.5 + Math.random() * 3.5,
      alpha: 0.65 + Math.random() * 0.35,
      decay: 0.0032 + Math.random() * 0.0025,
      color:
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)] ||
        "#E9D5B5",
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.06,
    }));

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const render = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = 0;

      for (const p of particles) {
        if (p.alpha <= 0.02) continue;
        alive += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        ctx.restore();
      }

      if (alive > 0) {
        rafRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        rafRef.current = null;
      }
    };

    setHasCelebrated(true);
    rafRef.current = requestAnimationFrame(render);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            launchParticles();
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReduced, launchParticles]);

  const hasCustomName =
    siteConfig.girlfriendName &&
    !siteConfig.girlfriendName.includes("[");

  const hasCustomDate =
    siteConfig.birthdayDate &&
    !siteConfig.birthdayDate.includes("[");

  return (
    <section
      ref={sectionRef}
      id="birthday"
      aria-labelledby="birthday-heading"
      className="relative overflow-hidden bg-[#160F13] py-[var(--section-py)] text-[#FFF7F0]"
    >
      {/* Warm golden cinematic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(233, 213, 181, 0.14) 0%, rgba(122, 48, 71, 0.22) 38%, rgba(22, 15, 19, 1) 78%)",
        }}
      />

      {/* Lightweight Canvas Celebration Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="safe-px relative z-20 mx-auto max-w-[76rem]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Showcase */}
          <AnimatedSection
            variant="mask"
            className="mx-auto w-full max-w-md lg:col-span-5 lg:col-start-2"
          >
            <div className="relative bg-gradient-to-b from-[#E9D5B5]/25 via-[#D89BA8]/15 to-transparent p-[1px] shadow-[var(--shadow-paper)]">
              <div className="bg-[#1B0D14] p-3 sm:p-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <SafeImage
                    src={siteConfig.birthdayImage}
                    alt={
                      hasCustomName
                        ? `Birthday portrait of ${siteConfig.girlfriendName}`
                        : "Favorite birthday portrait of her"
                    }
                    fill
                    sizes="(max-width: 1024px) 88vw, 36vw"
                    focalPoint={siteConfig.birthdayImageFocalPoint}
                    className="object-cover"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between px-1">
                  <span className="font-hand text-xl text-[#E9D5B5]">
                    {hasCustomName
                      ? `happy birthday, ${siteConfig.girlfriendName}`
                      : "happy birthday, beautiful"}
                  </span>
                  {hasCustomDate && (
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8A5AA]">
                      {siteConfig.birthdayDate}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Editorial Celebration Copy */}
          <div className="text-center lg:col-span-5 lg:col-start-8 lg:text-left">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#E9D5B5]">
                Chapter 07 &mdash; Her Birthday
              </p>
            </AnimatedSection>

            <SplitTextReveal
              as="h2"
              lines={["Today is all", "about you."]}
              italicLineIndices={[1]}
              className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#FFF7F0]"
              lineClassName="last:text-[#E9D5B5]"
            />

            <AnimatedSection delay={0.18}>
              <p
                id="birthday-heading"
                className="mt-6 text-base leading-[1.8] text-[#FFF7F0]/86 sm:text-lg"
              >
                Happy birthday to the girl who has made these past weeks feel a
                little more special.
              </p>
              <p className="mt-4 text-sm leading-[1.8] text-[#B8A5AA] sm:text-base">
                I hope today gives you back even a fraction of the warmth,
                kindness, and happiness you bring into my life without even
                trying.
              </p>
            </AnimatedSection>

            {!prefersReduced && (
              <AnimatedSection delay={0.28} className="mt-8">
                <button
                  type="button"
                  onClick={launchParticles}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#E9D5B5]/35 bg-[#260D17]/75 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#E9D5B5] transition-colors hover:border-[#E9D5B5] hover:text-[#FFF7F0]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{hasCelebrated ? "A little more sparkle" : "Celebrate"}</span>
                </button>
              </AnimatedSection>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
