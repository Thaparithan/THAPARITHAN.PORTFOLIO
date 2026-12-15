"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

interface TiltSpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accent?: "cyan" | "violet" | "emerald";
  maxTilt?: number;
}

const SPOTLIGHT_COLOR = {
  cyan: "rgba(0, 229, 255, 0.14)",
  violet: "rgba(124, 58, 237, 0.16)",
  emerald: "rgba(16, 185, 129, 0.14)",
};

/**
 * Zero-re-render 3D tilt + spotlight card: mutates DOM transform & spotlight CSS directly
 * via refs so hovering triggers 0 React reconciliations at 60–120Hz.
 */
export function TiltSpotlightCard({
  children,
  className,
  accent = "cyan",
  maxTilt = 5,
  ...rest
}: TiltSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(520px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${SPOTLIGHT_COLOR[accent]}, transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)" }}
      className={cn(
        "glass-panel relative overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-cyan-400/30",
        className
      )}
      {...rest}
    >
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
