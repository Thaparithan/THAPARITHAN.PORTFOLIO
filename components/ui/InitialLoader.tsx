"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

export function InitialLoader() {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    // Attempt autoplay safely; fallback dismiss after 5.6s max if browser blocks autoplay
    const v = videoRef.current;
    if (v) {
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setTimeout(() => setVisible(false), 1200);
        });
      }
    }

    const safetyTimer = setTimeout(() => {
      setVisible(false);
    }, 5800);

    return () => clearTimeout(safetyTimer);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
        >
          <video
            ref={videoRef}
            src="/assets/zynor-intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => setVisible(false)}
            onError={() => setVisible(false)}
            className="h-full w-full max-w-6xl object-contain"
          />

          {/* Subtle radial vignette blending seamlessly into dark obsidian */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.75)_100%)]"
          />

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-6 bottom-6 z-10 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-white sm:right-8 sm:bottom-8"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
