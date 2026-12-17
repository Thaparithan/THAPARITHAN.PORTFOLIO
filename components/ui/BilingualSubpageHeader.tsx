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
  accent?: "cyan" | "violet" | "emerald";
  icon: "book" | "teaching" | "freelance";
}

export function BilingualSubpageHeader({
  backHref,
  backLabel,
  switchHref,
  switchLabel,
  eyebrow,
  title,
  description,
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
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{tr(backLabel)}</span>
        </Link>
        {switchHref && switchLabel && (
          <Link
            href={switchHref}
            className="font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
          >
            {tr(switchLabel)}
          </Link>
        )}
      </div>

      <header className="mt-7 mb-8 max-w-2xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-primary)]">
          <Icon className="h-3.5 w-3.5" />
          <span>{tr(eyebrow)}</span>
        </div>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
          {tr(title)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
          {tr(description)}
        </p>
      </header>
    </>
  );
}
