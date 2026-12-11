"use client";

import React, { useRef, useState } from "react";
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

export function TiltSpotlightCard({
  children,
  className,
  accent = "cyan",
  maxTilt = 6,
  ...rest
}: TiltSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
    setSpotlight({ x: px * 100, y: py * 100, visible: true });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
    setSpotlight((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={cn(
        "glass-panel relative overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-cyan-400/30",
        className
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, ${SPOTLIGHT_COLOR[accent]}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
