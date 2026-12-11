"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-reactive ambient lighting layer synced with GSAP ScrollTrigger.
 * Smoothly shifts subtle background lighting from Electric Cyan -> Neon Violet -> Emerald
 * as the visitor moves through portfolio chapters without blocking content readability.
 */
export function ScrollAmbientAura() {
  const reducedMotion = useReducedMotionPref();
  const cyanOrbRef = useRef<HTMLDivElement>(null);
  const violetOrbRef = useRef<HTMLDivElement>(null);
  const emeraldOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (cyanOrbRef.current) {
        gsap.to(cyanOrbRef.current, {
          yPercent: 28,
          xPercent: -12,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
          },
        });
      }
      if (violetOrbRef.current) {
        gsap.to(violetOrbRef.current, {
          yPercent: -24,
          xPercent: 10,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "65% bottom",
            scrub: 1.4,
          },
        });
      }
      if (emeraldOrbRef.current) {
        gsap.to(emeraldOrbRef.current, {
          yPercent: -35,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "35% top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="cyber-grid-bg absolute inset-0 opacity-75 dark:opacity-100" />
      <div
        ref={cyanOrbRef}
        className="absolute -top-36 left-[8%] h-[420px] w-[420px] rounded-full bg-[#00E5FF]/[0.09] blur-[120px] dark:bg-[#00E5FF]/[0.11]"
      />
      <div
        ref={violetOrbRef}
        className="absolute top-[38%] right-[4%] h-[460px] w-[460px] rounded-full bg-[#7C3AED]/[0.08] blur-[130px] dark:bg-[#7C3AED]/[0.12]"
      />
      <div
        ref={emeraldOrbRef}
        className="absolute bottom-[-120px] left-[28%] h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.07] opacity-40 blur-[130px] dark:bg-[#10B981]/[0.10]"
      />
    </div>
  );
}
