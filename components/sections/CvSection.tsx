"use client";

import React from "react";
import Image from "next/image";
import { Download, ExternalLink, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";

/**
 * High-conversion executive Resume strip — avoids repeating 700px of Education/Experience/Skills
 * already displayed above while keeping CV open/download 1 click away.
 */
export function CvSection() {
  const { locale, ui, tr } = useLocale();

  return (
    <section id="cv" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TiltSpotlightCard accent="emerald" maxTilt={2} className="studio-card-rim p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-cyan-400/45 shadow-[0_0_24px_rgba(0,229,255,0.18)]">
                <Image
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {ui.cv.eyebrow}
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-3xl">
                  {ui.cv.heading}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-body)]">
                  {tr(PROFILE.educationStatusBadge)} · {tr(PROFILE.location)} ·{" "}
                  {locale === "ta"
                    ? "1-பக்க மென்பொருள் பொறியியல் சுயவிவரம் (PDF)"
                    : "1-Page Software Engineering Resume (PDF)"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF] sm:text-sm"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{ui.cv.openTabBtn}</span>
              </a>

              <a
                href={PROFILE.cvPath}
                download="Thangavel-Thaparithan-CV.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#10B981] px-6 py-2.5 text-xs font-bold text-[#050814] shadow-[0_0_24px_rgba(0,229,255,0.25)] transition hover:brightness-110 sm:text-sm"
              >
                <Download className="h-4 w-4" />
                <span>{ui.cv.downloadBtn}</span>
              </a>
            </div>
          </div>
        </TiltSpotlightCard>
      </div>
    </section>
  );
}
