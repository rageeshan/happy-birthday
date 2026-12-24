"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Memory } from "@/types/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { formatCounter } from "@/lib/assets";

interface HorizontalMemoriesProps {
  items: Memory[];
  onSelectMemory: (globalIndex: number, triggerEl: HTMLButtonElement) => void;
}

export function HorizontalMemories({
  items,
  onSelectMemory,
}: HorizontalMemoriesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReduced) return;

    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 80);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(800, getScrollDistance())}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                items.length - 1,
                Math.max(0, Math.round(self.progress * (items.length - 1)))
              );
              setActiveSlide((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        // Subtle inner horizontal parallax for photographs inside the filmstrip
        const innerImgs = track.querySelectorAll<HTMLElement>(".filmstrip-photo");
        innerImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.08, xPercent: -4 },
            {
              scale: 1.08,
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [items.length, prefersReduced]);

  const scrollMobileBy = (dir: -1 | 1) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.82;
    el.scrollBy({ left: dir * step, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Featured memory filmstrip"
      className="sky-surface relative overflow-hidden border-y border-[#3D6A96]/14 py-16 text-[#122336] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-12"
    >
      {/* Oversized background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-8 -translate-y-1/2 select-none opacity-[0.06]"
      >
        <span className="font-display text-[clamp(6rem,18vw,16rem)] font-light tracking-[0.08em] uppercase text-[#122336]">
          MEMORIES
        </span>
      </div>

      {/* Top exhibition bar */}
      <div className="safe-px relative z-10 mx-auto mb-8 flex w-full max-w-[78rem] flex-wrap items-end justify-between gap-4 lg:mb-10">
        <div>
          <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
            Filmstrip Reel &mdash; Highlights
          </p>
          <KineticHeading
            as="h2"
            mode="words"
            lines={["Frames in motion."]}
            className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-normal leading-tight text-[#122336]"
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium tracking-[0.26em] text-[#3D6A96] tabular-nums">
            {formatCounter(activeSlide, items.length)}
          </span>
          <div className="hidden h-[2px] w-36 overflow-hidden rounded-full bg-[#3D6A96]/18 lg:block">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#3D6A96]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          {/* Mobile prev/next controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              aria-label="Previous featured memory"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3D6A96]/28 bg-[#FDFEFF] text-[#122336]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              aria-label="Next featured memory"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3D6A96]/28 bg-[#FDFEFF] text-[#122336]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="relative z-10 hidden lg:block">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-12 pl-[max(2rem,6vw)] pr-[18vw] will-change-transform"
        >
          {items.map((memory, idx) => {
            const isWide = memory.orientation === "landscape";
            const isActive = activeSlide === idx;
            const verticalOffset =
              idx % 3 === 0 ? "translate-y-0" : idx % 3 === 1 ? "-translate-y-5" : "translate-y-5";

            return (
              <article
                key={memory.id}
                className={`shrink-0 transition-opacity duration-500 ${verticalOffset} ${
                  isWide ? "w-[44vw] max-w-[640px]" : "w-[30vw] max-w-[440px]"
                } ${isActive ? "opacity-100" : "opacity-85"}`}
              >
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={(e) => onSelectMemory(idx, e.currentTarget)}
                  className="group relative block w-full border border-[#3D6A96]/18 bg-[#FDFEFF] p-3.5 text-left shadow-[var(--shadow-paper)] transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#EAF2FA] ${
                      isWide ? "aspect-[16/10]" : "aspect-[4/5]"
                    }`}
                  >
                    <div className="filmstrip-photo h-full w-full will-change-transform">
                      <SafeImage
                        src={memory.image}
                        alt={memory.alt}
                        fill
                        sizes="45vw"
                        focalPoint={memory.focalPoint || "50% 40%"}
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute top-3 left-3 rounded-full bg-[#FDFEFF]/88 px-2.5 py-0.5 text-[10px] tracking-[0.22em] text-[#122336]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
                    <div>
                      <h3 className="font-display text-2xl text-[#122336]">
                        {memory.title}
                      </h3>
                      {memory.note && (
                        <p className="mt-1 font-hand text-lg text-[#3D6A96]">
                          {memory.note}
                        </p>
                      )}
                    </div>
                    {memory.date && (
                      <span className="shrink-0 text-[11px] tracking-[0.12em] text-[#597087]">
                        {memory.date}
                      </span>
                    )}
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Native Horizontal Swipe Strip */}
      <div
        ref={mobileScrollRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          const ratio =
            el.scrollWidth > el.clientWidth
              ? el.scrollLeft / (el.scrollWidth - el.clientWidth)
              : 0;
          const idx = Math.round(ratio * (items.length - 1));
          setActiveSlide(Math.max(0, Math.min(items.length - 1, idx)));
        }}
        className="safe-px relative z-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:hidden"
      >
        {items.map((memory, idx) => (
          <article
            key={memory.id}
            className="w-[80vw] max-w-[340px] shrink-0 snap-center"
          >
            <button
              type="button"
              onClick={(e) => onSelectMemory(idx, e.currentTarget)}
              className="block w-full border border-[#3D6A96]/18 bg-[#FDFEFF] p-3 text-left shadow-[var(--shadow-print)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAF2FA]">
                <SafeImage
                  src={memory.image}
                  alt={memory.alt}
                  fill
                  sizes="82vw"
                  focalPoint={memory.focalPoint || "50% 40%"}
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#FDFEFF]/88 px-2.5 py-0.5 text-[10px] tracking-[0.22em] text-[#122336]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-3 px-1">
                <h3 className="font-display text-xl text-[#122336]">
                  {memory.title}
                </h3>
                {memory.note && (
                  <p className="mt-1 font-hand text-lg text-[#3D6A96]">
                    {memory.note}
                  </p>
                )}
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
