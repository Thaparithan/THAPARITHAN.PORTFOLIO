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

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  accent: _accent,
  className,
}: SectionHeadingProps) {
  void _accent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-10 md:mb-12",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-primary)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-sans text-2xl font-semibold tracking-[-0.03em] text-[var(--text-heading)] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
