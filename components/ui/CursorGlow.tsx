"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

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
    let targetX = -500;
    let targetY = -500;
    let curX = -500;
    let curY = -500;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    const tick = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      el.style.transform = `translate3d(${curX - 210}px, ${curY - 210}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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
