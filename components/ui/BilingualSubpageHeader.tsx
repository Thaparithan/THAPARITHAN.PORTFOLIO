"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import type { LocalizedText } from "@/types/portfolio";

interface BilingualSubpageHeaderProps {
  backHref: string;
  backLabel: LocalizedText;
  switchHref?: string;
  switchLabel?: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  accent: "cyan" | "violet" | "emerald";
  icon: "book" | "teaching" | "freelance";
}

const BADGE_CLASS = {
  cyan: "border-cyan-500/35 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]",
  violet: "border-violet-500/35 bg-violet-500/10 text-[#6D28D9] dark:text-[#A78BFA]",
  emerald: "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

export function BilingualSubpageHeader({
  backHref,
  backLabel,
  switchHref,
  switchLabel,
  eyebrow,
  title,
  description,
  accent,
  icon,
}: BilingualSubpageHeaderProps) {
  const { tr } = useLocale();
  const Icon =
    icon === "teaching" ? GraduationCap : icon === "freelance" ? Briefcase : BookOpen;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0095B3] hover:underline dark:text-[#00E5FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          {tr(backLabel)}
        </Link>
        {switchHref && switchLabel && (
          <Link
            href={switchHref}
            className="font-mono text-xs font-semibold text-[#6D28D9] hover:underline dark:text-[#A78BFA]"
          >
            {tr(switchLabel)}
          </Link>
        )}
      </div>

      <header className="mt-8 mb-8 max-w-3xl">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${BADGE_CLASS[accent]}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {tr(eyebrow)}
        </span>
        <h1 className="mt-4 font-syne text-3xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-5xl">
          {tr(title)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
          {tr(description)}
        </p>
      </header>
    </>
  );
}
