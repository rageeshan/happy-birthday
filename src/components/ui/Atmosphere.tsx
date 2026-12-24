"use client";

import React from "react";

interface AtmosphereProps {
  variant?: "mist" | "sunlight" | "twilight";
}

export function Atmosphere({ variant = "mist" }: AtmosphereProps) {
  const glowPrimary =
    variant === "sunlight"
      ? "rgba(216, 195, 165, 0.28)"
      : variant === "twilight"
        ? "rgba(123, 163, 204, 0.24)"
        : "rgba(199, 220, 240, 0.34)";

  const glowSecondary =
    variant === "sunlight"
      ? "rgba(168, 203, 235, 0.26)"
      : "rgba(216, 195, 165, 0.16)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="animate-orb-slow absolute -top-24 -left-24 h-[32rem] w-[32rem] rounded-full opacity-80"
        style={{
          background: `radial-gradient(circle, ${glowPrimary} 0%, transparent 70%)`,
        }}
      />
      <div
        className="animate-orb-reverse absolute -right-24 -bottom-24 h-[30rem] w-[30rem] rounded-full opacity-75"
        style={{
          background: `radial-gradient(circle, ${glowSecondary} 0%, transparent 70%)`,
        }}
      />
      <div className="film-grain absolute inset-0 opacity-[0.025]" />
    </div>
  );
}
