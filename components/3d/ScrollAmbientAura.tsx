"use client";

import React from "react";

/**
 * Clean flat background canvas with a restrained monochrome top wash.
 */
export function ScrollAmbientAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(9,9,11,0.035),transparent)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(255,255,255,0.04),transparent)]" />
    </div>
  );
}
