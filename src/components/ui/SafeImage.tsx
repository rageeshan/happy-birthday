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
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#260D17] via-[#3A1726] to-[#160F13] p-6 text-center text-[#E9D5B5]/80 ${className}`}
      >
        <span className="font-display text-lg italic tracking-wide">
          {fallbackLabel || alt}
        </span>
        <span className="mt-2 text-xs uppercase tracking-[0.2em] text-[#B8A5AA]">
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
