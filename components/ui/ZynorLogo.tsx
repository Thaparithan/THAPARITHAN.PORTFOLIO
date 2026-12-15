"use client";

import React from "react";
import Image from "next/image";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ZynorLogoProps {
  variant?: "mark" | "full";
  forceDark?: boolean;
  className?: string;
  priority?: boolean;
}

export function ZynorLogo({
  variant = "mark",
  forceDark = false,
  className,
  priority = false,
}: ZynorLogoProps) {
  const darkSrc = variant === "full" ? PROFILE.logos.darkFull : PROFILE.logos.darkMark;
  const lightSrc = variant === "full" ? PROFILE.logos.lightFull : PROFILE.logos.lightMark;
  const width = variant === "full" ? 260 : 44;
  const height = variant === "full" ? 226 : 42;
  const alt = variant === "full" ? "ZYNOR — Zenith, Yielding, Next-Gen, Optimization, Revolution" : "ZYNOR Logo";

  if (forceDark) {
    return (
      <Image
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={cn("h-auto w-auto object-contain select-none", className)}
      />
    );
  }

  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <Image
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="hidden h-full w-auto object-contain select-none dark:block"
      />
      <Image
        src={lightSrc}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="block h-full w-auto object-contain select-none dark:hidden"
      />
    </span>
  );
}
