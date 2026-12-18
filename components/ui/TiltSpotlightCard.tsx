"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TiltSpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accent?: "cyan" | "violet" | "emerald";
  maxTilt?: number;
}

/**
 * Clean, flat surface card with a subtle 1px border hover transition.
 * Keeps optional accent/maxTilt props for API compatibility across sections.
 */
export function TiltSpotlightCard({
  children,
  className,
  accent: _accent,
  maxTilt: _maxTilt,
  ...rest
}: TiltSpotlightCardProps) {
  void _accent;
  void _maxTilt;

  return (
    <div
      className={cn(
        "relative min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-glow)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
