"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  accent?: "cyan" | "violet" | "emerald";
  className?: string;
}

const EYEBROW_COLORS = {
  cyan: "text-[#0095B3] dark:text-[#00E5FF] border-cyan-500/30 bg-cyan-500/10",
  violet: "text-[#6D28D9] dark:text-[#A78BFA] border-violet-500/30 bg-violet-500/10",
  emerald: "text-[#059669] dark:text-[#10B981] border-emerald-500/30 bg-emerald-500/10",
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  accent = "cyan",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]",
          EYEBROW_COLORS[accent]
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-body)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
