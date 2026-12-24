"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";
import {
  getRelationshipDuration,
  padTwo,
  type RelationshipDuration,
} from "@/lib/date";

export function RelationshipCounter() {
  const [duration, setDuration] = useState<RelationshipDuration | null>(null);

  const shouldShowLive =
    siteConfig.showRelationshipCounter &&
    Boolean(siteConfig.relationshipStartDate.trim());

  useEffect(() => {
    if (!shouldShowLive) return;

    const update = () => {
      setDuration(getRelationshipDuration(siteConfig.relationshipStartDate));
    };

    const initialTimer = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [shouldShowLive]);

  // Fallback when real start date is not yet configured
  if (!shouldShowLive || !duration) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-[10px] border border-[#3D6A96]/18 bg-[#EAF2FA]/85 px-6 py-5 text-center shadow-[var(--shadow-envelope)]">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#3D6A96]">
          Every little moment counts
        </p>
        <p className="mt-2 font-display text-2xl italic text-[#122336]">
          Nearly two months of us
        </p>
        <p className="mt-1 text-xs text-[#597087]">
          And I&apos;m still looking forward to tomorrow with you.
        </p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: String(duration.days) },
    { label: "Hours", value: padTwo(duration.hours) },
    { label: "Minutes", value: padTwo(duration.minutes) },
    { label: "Seconds", value: padTwo(duration.seconds) },
  ];

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-[10px] border border-[#3D6A96]/22 bg-[#EAF2FA] px-6 py-6 text-center shadow-[var(--shadow-envelope)]">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
        {siteConfig.websiteName} &middot; Time Together
      </p>

      <div className="mt-5 grid grid-cols-4 gap-3 sm:gap-6">
        {units.map((unit) => (
          <div key={unit.label} className="flex flex-col items-center">
            <span className="font-display text-3xl font-light tabular-nums text-[#122336] sm:text-4xl">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#597087]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-5 font-hand text-xl text-[#3D6A96]">
        And I&apos;m still looking forward to tomorrow with you.
      </p>
    </div>
  );
}
