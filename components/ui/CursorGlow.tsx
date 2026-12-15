"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

/**
 * Demand-driven desktop pointer glow: sleeps cleanly with 0 CPU/RAF usage when
 * the cursor is stationary and resumes seamlessly on pointer movement.
 */
export function CursorGlow() {
  const reducedMotion = useReducedMotionPref();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const el = glowRef.current;
    if (!el) return;

    let rafId = 0;
    let running = false;
    let targetX = -500;
    let targetY = -500;
    let curX = -500;
    let curY = -500;

    const tick = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.18;
      curY += dy * 0.18;
      el.style.transform = `translate3d(${curX - 210}px, ${curY - 210}px, 0)`;

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
      startLoop();
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-500 lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(0,229,255,0.085) 0%, rgba(124,58,237,0.045) 38%, transparent 70%)",
      }}
    />
  );
}
