"use client";

import React from "react";
import { Play } from "lucide-react";
import { motion } from "motion/react";
import type { Memory } from "@/types/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { resolveAssetPath } from "@/lib/assets";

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

export function MemoryCard({
  memory,
  index,
  onSelect,
  className = "",
}: MemoryCardProps) {
  const prefersReduced = useReducedMotion();
  const orientation = memory.orientation || "portrait";
  const frameStyle = memory.frameStyle || "editorial";
  const aspectClass =
    frameStyle === "cinematic"
      ? "aspect-[16/9]"
      : ASPECT_BY_ORIENTATION[orientation];

  const isPolaroid = frameStyle === "polaroid";
  const tiltClass = isPolaroid
    ? index % 2 === 0
      ? "lg:-rotate-1 lg:hover:rotate-0"
      : "lg:rotate-1 lg:hover:rotate-0"
    : "";

  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 26, clipPath: "inset(4% 0% 4% 0%)" }
      }
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: MOTION_DURATION.slow,
        delay: (index % 3) * 0.08,
        ease: MOTION_EASE.editorial,
      }}
      className={`memory-card-item ${className}`}
    >
      <button
        type="button"
        onClick={(e) => onSelect(index, e.currentTarget)}
        aria-label={`Open memory ${frameNumber}: ${memory.title}`}
        className={`group block w-full text-left transition-transform duration-500 focus-visible:outline-2 focus-visible:outline-[#3D6A96] ${tiltClass} ${
          isPolaroid
            ? "border border-[#3D6A96]/14 bg-[#FDFEFF] p-3 pb-5 text-[#122336] shadow-[var(--shadow-print)] sm:p-4 sm:pb-6"
            : "border border-[#3D6A96]/18 bg-[#F7FAFD]/95 p-2.5 text-[#122336] shadow-[var(--shadow-print)] sm:p-3"
        }`}
      >
        <div
          className={`relative w-full overflow-hidden bg-[#DCE9F7] ${aspectClass}`}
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
                className="h-full w-full object-cover transition-transform duration-700 lg:group-hover:scale-[1.03]"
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
              className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.035]"
            />
          )}

          <span className="absolute bottom-3 left-3 rounded-full bg-[#FDFEFF]/85 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-[#122336] backdrop-blur-sm">
            {frameNumber}
          </span>
        </div>

        <div className="mt-3.5 px-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl leading-snug text-[#122336] sm:text-2xl">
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
    </motion.article>
  );
}
