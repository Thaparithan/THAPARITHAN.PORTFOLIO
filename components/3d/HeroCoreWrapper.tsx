"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const HeroCoreScene = dynamic(() => import("./HeroCoreScene"), {
  ssr: false,
  loading: () => <StaticCoreFallback />,
});

function StaticCoreFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-500/15 via-violet-600/15 to-emerald-500/10 blur-[1px]" />
        <div className="absolute inset-6 rounded-full border border-violet-500/35 border-dashed" />
        <div className="absolute inset-14 rounded-3xl rotate-45 border border-cyan-300/40 bg-slate-900/50 backdrop-blur-xl shadow-[0_0_60px_rgba(0,229,255,0.2)]" />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[0.3em] text-cyan-300/80">
          ZYNOR CORE
        </div>
      </div>
    </div>
  );
}

export function HeroCoreWrapper() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);

    // Check WebGL availability safely
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", checkViewport);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[340px] w-full sm:h-[440px] lg:h-[560px]"
    >
      {/* Subtle radial glow behind 3D canvas */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,255,0.14),rgba(124,58,237,0.10)_42%,transparent_72%)] blur-2xl" />
      {reducedMotion || !webglReady ? (
        <StaticCoreFallback />
      ) : (
        <HeroCoreScene isDark={theme === "dark"} isMobile={isMobile} inView={inView} />
      )}
    </div>
  );
}
