"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { useLocale } from "@/hooks/useLocale";

const SESSION_KEY = "zynor_intro_seen_v1";

/**
 * Plays the ZYNOR brand intro video cleanly once per browser session (~2.5s at 1.85x),
 * never blocking returning navigations or reduced-motion visitors.
 */
export function InitialLoader() {
  const reducedMotion = useReducedMotionPref();
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore restricted sessionStorage
    }

    setVisible(true);

    const safetyTimer = setTimeout(() => {
      setVisible(false);
    }, 2800);

    return () => clearTimeout(safetyTimer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = 1.85;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setVisible(false);
      });
    }
  }, [visible]);

  if (reducedMotion || !visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
        >
          <video
            ref={videoRef}
            src="/assets/zynor-intro.mp4"
            autoPlay
            muted
            playsInline
            preload="metadata"
            onEnded={() => setVisible(false)}
            onError={() => setVisible(false)}
            className="h-full w-full max-w-6xl object-contain"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.75)_100%)]"
          />

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-6 bottom-6 z-10 min-h-[40px] rounded-full border border-white/20 bg-black/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-white sm:right-8 sm:bottom-8"
          >
            {locale === "ta" ? "தவிர்க்கவும்" : "Skip Intro"}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
