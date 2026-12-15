"use client";

import React from "react";

/**
 * Pure CSS ambient lighting backdrop — zero JS scroll listeners, zero GSAP overhead,
 * and zero extra WebGL contexts so 100% of GPU budget goes to the Hero 3D ZYNOR Quantum Core.
 */
export function ScrollAmbientAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="cyber-grid-bg absolute inset-0 opacity-70 dark:opacity-100" />
      <div className="absolute -top-36 left-[6%] h-[380px] w-[380px] rounded-full bg-[#00E5FF]/[0.08] blur-[110px] dark:bg-[#00E5FF]/[0.11]" />
      <div className="absolute top-[38%] right-[4%] h-[420px] w-[420px] rounded-full bg-[#7C3AED]/[0.07] blur-[120px] dark:bg-[#7C3AED]/[0.11]" />
      <div className="absolute bottom-[-120px] left-[28%] h-[380px] w-[380px] rounded-full bg-[#10B981]/[0.06] opacity-55 blur-[120px] dark:bg-[#10B981]/[0.09]" />
    </div>
  );
}
