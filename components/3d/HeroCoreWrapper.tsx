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
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-68 sm:w-68">
        <div className="absolute inset-0 rounded-full border border-[var(--border-subtle)]" />
        <div className="absolute inset-6 rounded-full border border-[var(--border-subtle)]" />
        <ZynorLogo variant="mark" className="h-20 w-20 opacity-90" />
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
      className="relative h-[300px] w-full sm:h-[380px] lg:h-[460px]"
    >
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
