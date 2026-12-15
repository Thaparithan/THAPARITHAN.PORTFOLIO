"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

const HeroCoreScene = dynamic(() => import("./HeroCoreScene"), {
  ssr: false,
  loading: () => <StaticCoreFallback />,
});

function StaticCoreFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-cyan-400/20" />
        <div className="absolute inset-5 rounded-full border border-violet-500/25 rotate-45" />
        <div className="absolute inset-12 rounded-full border border-white/10" />
        <div className="relative flex flex-col items-center gap-3">
          <ZynorLogo variant="mark" className="h-24 w-24 opacity-95 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]" />
          <span className="font-mono text-[10px] tracking-[0.32em] text-cyan-300/80 uppercase">
            ZYNOR QUANTUM CORE
          </span>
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
  const [isHovered, setIsHovered] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        setWebglReady(false);
      } else {
        // Immediately release probe context so we never leak an extra WebGL context
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[460px] lg:h-[580px]"
    >
      {/* Seamless soft radial ambient cyan/violet depth glow — zero hard borders */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-full blur-3xl transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-80"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.16) 0%, rgba(139,92,246,0.11) 36%, transparent 68%)",
        }}
      />
      {reducedMotion || !webglReady ? (
        <StaticCoreFallback />
      ) : (
        <HeroCoreScene
          isDark={theme === "dark"}
          isMobile={isMobile}
          inView={inView}
          isHovered={isHovered}
        />
      )}
    </div>
  );
}
