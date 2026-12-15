"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const Ambient3DScene = dynamic(() => import("./Ambient3DScene"), {
  ssr: false,
});

export function Ambient3DWrapper() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    // Enable on tablet/desktop where WebGL is available
    if (window.innerWidth < 640) return;
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      if (gl) setEnabled(true);
    } catch {
      setEnabled(false);
    }
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] opacity-85"
    >
      <Ambient3DScene isDark={theme === "dark"} />
    </div>
  );
}
