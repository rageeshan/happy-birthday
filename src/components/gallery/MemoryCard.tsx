"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { MaskedReveal, type MaskRevealStyle } from "@/components/animations/MaskedReveal";
import { usePointerCapabilities } from "@/hooks/usePointerCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { resolveAssetPath } from "@/lib/assets";
import type { Memory } from "@/types/content";

interface MemoryCardProps {
  memory: Memory;
  index: number;
  onSelect: (index: number, triggerEl: HTMLButtonElement) => void;
  className?: string;
}

const ASPECT_BY_ORIENTATION = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
} as const;

const MASK_CYCLE: MaskRevealStyle[] = [
  "vertical",
  "diagonal",
  "iris",
  "horizontal",
  "circle",
];

export function MemoryCard({
  memory,
  index,
  onSelect,
  className = "",
}: MemoryCardProps) {
  const prefersReduced = useReducedMotion();
  const { hasFinePointer } = usePointerCapabilities();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const orientation = memory.orientation || "portrait";
  const frameStyle = memory.frameStyle || "editorial";
  const aspectClass =
    frameStyle === "cinematic"
      ? "aspect-[16/9]"
      : ASPECT_BY_ORIENTATION[orientation];

  const isPolaroid = frameStyle === "polaroid";
  const maskStyle = MASK_CYCLE[index % MASK_CYCLE.length] ?? "vertical";
  const frameNumber = String(index + 1).padStart(2, "0");

  const restingTilt = isPolaroid
    ? index % 2 === 0
      ? "lg:-rotate-[1.4deg]"
      : "lg:rotate-[1.4deg]"
    : "";

  const canTilt = hasFinePointer && !prefersReduced;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 5.5).toFixed(2)),
      ry: Number((px * 5.5).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  return (
    <article
      className={`memory-card-item ${
        index % 2 === 0 ? "memory-layer-slow" : "memory-layer-fast"
      } ${className}`}
    >
      <button
        type="button"
        data-cursor="VIEW MEMORY"
        onClick={(e) => onSelect(index, e.currentTarget)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`Open memory ${frameNumber}: ${memory.title}`}
        style={
          canTilt
            ? {
                transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
            : undefined
        }
        className={`group relative block w-full text-left transition-[transform,box-shadow] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-[#3D6A96] ${restingTilt} lg:hover:rotate-0 ${
          isPolaroid
            ? "border border-[#3D6A96]/14 bg-[#FDFEFF] p-3 pb-5 text-[#122336] shadow-[var(--shadow-print)] sm:p-4 sm:pb-6"
            : "border border-[#3D6A96]/18 bg-[#F7FAFD]/95 p-2.5 text-[#122336] shadow-[var(--shadow-print)] sm:p-3"
        }`}
      >
        {/* Subtle decorative tape strip on polaroid frames */}
        {isPolaroid && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-2 bg-[#D8C3A5]/45 backdrop-blur-[1px]"
          />
        )}

        <MaskedReveal
          styleType={maskStyle}
          scaleFrom={1.14}
          className={`relative w-full bg-[#DCE9F7] ${aspectClass}`}
        >
          {memory.video ? (
            <>
              <video
                src={resolveAssetPath(memory.video)}
                poster={resolveAssetPath(memory.poster || memory.image)}
                muted
                loop
                playsInline
                autoPlay={!prefersReduced}
                className="h-full w-full object-cover transition-transform duration-700 lg:group-hover:scale-[1.04]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#FDFEFF]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#122336] backdrop-blur-sm">
                <Play className="h-2.5 w-2.5 fill-current" />
                Clip
              </span>
            </>
          ) : (
            <SafeImage
              src={memory.image}
              alt={memory.alt}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 60vw, 48vw"
              focalPoint={memory.focalPoint || "50% 40%"}
              className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.04]"
            />
          )}

          <span className="absolute bottom-3 left-3 rounded-full bg-[#FDFEFF]/88 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-[#122336] backdrop-blur-sm">
            {frameNumber}
          </span>
        </MaskedReveal>

        <div className="mt-3.5 px-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl leading-snug text-[#122336] transition-transform duration-300 lg:group-hover:translate-x-0.5 sm:text-2xl">
              {memory.title}
            </h3>
            {(memory.date || memory.location) && (
              <span className="text-[11px] tracking-[0.12em] text-[#597087]">
                {[memory.date, memory.location].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>

          {memory.note && (
            <p className="mt-1.5 font-hand text-lg leading-snug text-[#3D6A96]">
              {memory.note}
            </p>
          )}
        </div>
      </button>
    </article>
  );
}
