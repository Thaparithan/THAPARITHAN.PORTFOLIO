"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

const LETTERS = ["Z", "Y", "N", "O", "R"];

export function InitialLoader() {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.06,
            filter: "blur(10px)",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050814] text-slate-100"
        >
          {/* Ambient radial glow & grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(0,229,255,0.2),rgba(124,58,237,0.12)_38%,transparent_68%)]"
          />
          <div aria-hidden="true" className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-60" />

          {/* Center 3D Orbital Ring + Real ZYNOR Emblem */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-40 w-40 items-center justify-center">
              {/* Outer rotating dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-cyan-400/45"
              />
              {/* Inner counter-rotating ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-violet-500/50"
              />
              {/* Pulsing 3D emblem box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.65, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/50 bg-[#070D1F]/90 p-4 shadow-[0_0_60px_rgba(0,229,255,0.3)] backdrop-blur-xl"
              >
                <ZynorLogo variant="mark" forceDark priority className="h-14 w-14" />
              </motion.div>
            </div>

            {/* Staggered Kinetic Z Y N O R Wordmark */}
            <div className="mt-6 flex items-center gap-3.5">
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={letter}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-syne text-3xl font-extrabold tracking-[0.18em] text-white sm:text-4xl"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="mt-2 font-mono text-[11px] tracking-[0.28em] text-[#00E5FF]"
            >
              THANGAVEL THAPARITHAN · ENGINEERING THE FUTURE
            </motion.p>

            {/* Luminous Progress Bar + Percentage */}
            <div className="mt-7 w-64">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-slate-400">
                <span>INITIALIZING 3D SYSTEM</span>
                <span className="text-[#00E5FF]">{progress}%</span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#10B981] transition-[width] duration-75"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 rounded-full border border-white/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 transition hover:border-cyan-400/50 hover:text-white"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
