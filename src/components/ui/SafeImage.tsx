"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { resolveAssetPath } from "@/lib/assets";

interface SafeImageProps extends Omit<ImageProps, "src"> {
  src: string;
  focalPoint?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  focalPoint = "50% 40%",
  fallbackLabel,
  className = "",
  style,
  onError,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetPath(src);

  if (!resolvedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF2FA] via-[#DCE9F7] to-[#C7DCF0] p-6 text-center text-[#122336]/85 ${className}`}
      >
        <span className="font-display text-lg italic tracking-wide">
          {fallbackLabel || alt}
        </span>
        <span className="mt-2 text-xs uppercase tracking-[0.2em] text-[#597087]">
          Add photo to {src}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      className={className}
      style={{
        objectPosition: focalPoint,
        ...style,
      }}
      onError={(e) => {
        setHasError(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
}
