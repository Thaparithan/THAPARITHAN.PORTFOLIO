"use client";

import React, { useState } from "react";
import { Download, ExternalLink, FileText, Eye, CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { EDUCATION_TIMELINE, ACHIEVEMENT_ITEMS } from "@/data/education";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function CvSection() {
  const { ui, tr } = useLocale();
  const [viewMode, setViewMode] = useState<"interactive" | "pdf">("interactive");

  return (
    <section id="cv" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.cv.eyebrow}
          title={ui.cv.heading}
          subtitle={ui.cv.subtitle}
          accent="emerald"
        />

        {/* Controls Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("interactive")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition",
                viewMode === "interactive"
                  ? "bg-[#00E5FF] text-[#050814]"
                  : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              {ui.cv.interactiveView}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition",
                viewMode === "pdf"
                  ? "bg-[#00E5FF] text-[#050814]"
                  : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
              )}
            >
              <FileText className="h-3.5 w-3.5" />
              {ui.cv.pdfView}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{ui.cv.openTabBtn}</span>
            </a>

            <a
              href={PROFILE.cvPath}
              download="Thangavel-Thaparithan-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#10B981] px-5 py-2.5 text-xs font-semibold text-[#050814] shadow-[0_0_24px_rgba(0,229,255,0.25)] transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.cv.downloadBtn}</span>
            </a>
          </div>
        </div>

        {/* CV Preview Container */}
        <div className="glass-panel overflow-hidden rounded-2xl">
          {viewMode === "pdf" ? (
            <div className="w-full bg-[#090F22]">
              <iframe
                src={`${PROFILE.cvPath}#view=FitH`}
                title="Thangavel Thaparithan CV PDF Preview"
                className="h-[680px] w-full border-0"
              />
            </div>
          ) : (
            <div className="p-6 sm:p-10">
              {/* Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
                <div>
                  <h3 className="font-syne text-2xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-3xl">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#0095B3] dark:text-[#00E5FF]">
                    {tr(PROFILE.headline)}
                  </p>
                </div>
                <div className="space-y-1 text-xs text-[var(--text-muted)] md:text-right font-mono">
                  <p>{tr(PROFILE.location)}</p>
                  <p>
                    {PROFILE.email} · {PROFILE.phone}
                  </p>
                  <p>github.com/{PROFILE.githubUsername}</p>
                </div>
              </div>

              {/* Structured Verified Grid */}
              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                      Education & Academic Standing
                    </h4>
                    <div className="mt-3 space-y-3">
                      {EDUCATION_TIMELINE.map((edu) => (
                        <div
                          key={edu.id}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[var(--text-heading)]">
                              {tr(edu.title)}
                            </p>
                            <span className="font-mono text-[10px] text-[#10B981]">
                              {tr(edu.statusBadge)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {tr(edu.institution)} · {tr(edu.period)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA]">
                      Practical Experience
                    </h4>
                    <div className="mt-3 space-y-3">
                      {EXPERIENCE_TIMELINE.map((exp) => (
                        <div
                          key={exp.id}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[var(--text-heading)]">
                              {tr(exp.role)}
                            </p>
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              {tr(exp.period)}
                            </span>
                          </div>
                          <p className="text-xs text-[#0095B3] dark:text-[#00E5FF]">
                            {tr(exp.organization)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-7 lg:col-span-5">
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981]">
                      Core Technical Stack
                    </h4>
                    <div className="mt-3 space-y-3">
                      {SKILL_CATEGORIES.map((cat) => (
                        <div
                          key={cat.id}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5"
                        >
                          <p className="text-xs font-bold text-[var(--text-heading)]">
                            {tr(cat.title)}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                            {cat.skills.map((s) => s.name).join(" · ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                      Achievements
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs text-[var(--text-body)]">
                      {ACHIEVEMENT_ITEMS.map((item) => (
                        <li key={item.id} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                          <span>
                            <strong className="text-[var(--text-heading)]">
                              {tr(item.title)}
                            </strong>{" "}
                            — {tr(item.issuer)} ({item.date})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">{ui.cv.assetNote}</p>
      </div>
    </section>
  );
}
