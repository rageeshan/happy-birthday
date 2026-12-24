"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { ScrollTextReveal } from "@/components/animations/ScrollTextReveal";
import { MaskedReveal } from "@/components/animations/MaskedReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Atmosphere } from "@/components/ui/Atmosphere";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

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

const PARTICLE_COLORS = ["#7BA3CC", "#3D6A96", "#D8C3A5", "#A8CBEB"];

export function BirthdayCelebration() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitBorderRef = useRef<SVGRectElement>(null);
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

    const count = rect.width < 640 ? 32 : 54;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * rect.width,
      y: rect.height * (0.05 + Math.random() * 0.25),
      vx: (Math.random() - 0.5) * 1.4,
      vy: 0.7 + Math.random() * 1.5,
      size: 2.5 + Math.random() * 3.5,
      alpha: 0.65 + Math.random() * 0.35,
      decay: 0.0032 + Math.random() * 0.0025,
      color:
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)] ||
        "#7BA3CC",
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

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (portraitBorderRef.current) {
        gsap.fromTo(
          portraitBorderRef.current,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.5,
            ease: "cinematic",
            scrollTrigger: {
              trigger: portraitBorderRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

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
      ctx.revert();
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReduced, launchParticles]);

  const hasCustomName =
    siteConfig.girlfriendName && !siteConfig.girlfriendName.includes("[");

  const hasCustomDate =
    siteConfig.birthdayDate && !siteConfig.birthdayDate.includes("[");

  return (
    <section
      ref={sectionRef}
      id="birthday"
      aria-labelledby="birthday-heading"
      className="paper-surface relative overflow-hidden py-[var(--section-py)] text-[#122336]"
    >
      <Atmosphere variant="sunlight" />

      {/* Lightweight Canvas Celebration Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="safe-px relative z-20 mx-auto max-w-[76rem]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Showcase with circular iris reveal and drawn SVG frame */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-2">
            {/* Animated drawn outer frame */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]"
            >
              <rect
                ref={portraitBorderRef}
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="4"
                fill="none"
                stroke="rgba(61, 106, 150, 0.32)"
                strokeWidth="1"
              />
            </svg>

            <div className="relative border border-[#3D6A96]/18 bg-[#FDFEFF] p-3 shadow-[var(--shadow-paper)] sm:p-4">
              <MaskedReveal
                styleType="circle"
                scaleFrom={1.16}
                className="aspect-[4/5] w-full"
              >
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
              </MaskedReveal>
              <div className="mt-3.5 flex items-center justify-between px-1">
                <span className="font-hand text-xl text-[#3D6A96]">
                  {hasCustomName
                    ? `happy birthday, ${siteConfig.girlfriendName}`
                    : "happy birthday, beautiful"}
                </span>
                {hasCustomDate && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#597087]">
                    {siteConfig.birthdayDate}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Celebration Copy */}
          <div className="text-center lg:col-span-5 lg:col-start-8 lg:text-left">
            <AnimatedSection variant="fade">
              <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
                Chapter 07 &mdash; Her Birthday
              </p>
            </AnimatedSection>

            <KineticHeading
              as="h2"
              mode="chars"
              lines={["Today is all", "about you."]}
              italicLineIndices={[1]}
              italicClassName="italic text-[#3D6A96]"
              className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#122336]"
            />

            <div className="mt-6">
              <ScrollTextReveal
                id="birthday-heading"
                text="Happy birthday to the girl who has made these past weeks feel a little more special."
                className="text-base leading-[1.8] text-[#354C63] sm:text-lg"
              />
              <AnimatedSection delay={0.2}>
                <p className="mt-4 text-sm leading-[1.8] text-[#597087] sm:text-base">
                  I hope today gives you back even a fraction of the warmth,
                  kindness, and happiness you bring into my life without even
                  trying.
                </p>
              </AnimatedSection>
            </div>

            {!prefersReduced && (
              <AnimatedSection delay={0.28} className="mt-8">
                <MagneticButton
                  cursorLabel="SPARKLE"
                  onClick={launchParticles}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#3D6A96]/35 bg-[#EAF2FA] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#122336] transition-colors hover:border-[#3D6A96] hover:bg-[#3D6A96] hover:text-[#FDFEFF]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {hasCelebrated ? "A little more sparkle" : "Celebrate"}
                  </span>
                </MagneticButton>
              </AnimatedSection>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
