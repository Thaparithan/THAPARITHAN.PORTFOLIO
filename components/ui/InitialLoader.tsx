"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

export function InitialLoader() {
  const reducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      const seen = window.sessionStorage.getItem("tt-intro-seen");
      if (seen) return;
      setVisible(true);
      window.sessionStorage.setItem("tt-intro-seen", "1");
      const timer = setTimeout(() => setVisible(false), 1150);
      return () => clearTimeout(timer);
    } catch {
      return;
    }
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050814] text-slate-100"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/35 bg-slate-900/80 p-4 shadow-[0_0_50px_rgba(0,229,255,0.22)]">
              <ZynorLogo variant="mark" forceDark priority className="h-14 w-14" />
            </div>
            <div className="text-center">
              <div className="font-mono text-xs font-semibold tracking-[0.34em] text-cyan-300/90">
                ZYNOR // THANGAVEL THAPARITHAN
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-[0.26em] text-slate-500">
                BEYOND TECHNOLOGY · TOWARDS TOMORROW
              </div>
            </div>
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#10B981]"
              />
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-1 font-mono text-[11px] uppercase tracking-widest text-slate-500 transition hover:text-slate-200"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
