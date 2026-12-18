"use client";

import React from "react";
import { Award, Calendar, GraduationCap, Users } from "lucide-react";
import {
  ACADEMIC_VISION_STEPS,
  ACHIEVEMENT_ITEMS,
  EDUCATION_TIMELINE,
  LEADERSHIP_ITEMS,
} from "@/data/education";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { cn } from "@/lib/utils";

export function EducationSection() {
  const { ui, tr } = useLocale();

  return (
    <section
      id="education"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.education.eyebrow}
          title={ui.education.heading}
          subtitle={ui.education.subtitle}
        />

        {/* Academic Timeline */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <GraduationCap className="h-4 w-4" />
            <h3>{ui.education.timelineTitle}</h3>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {EDUCATION_TIMELINE.map((edu) => (
              <div key={edu.id} className="min-w-0">
                <TiltSpotlightCard className="h-full p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                        edu.statusType === "completed-awaited"
                          ? "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)]"
                      )}
                    >
                      {tr(edu.statusBadge)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5" />
                      {tr(edu.period)}
                    </span>
                  </div>

                  <h4 className="mt-3.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                    {tr(edu.title)}
                  </h4>
                  <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                    {tr(edu.institution)}
                    {edu.awardingBody && <span> · {tr(edu.awardingBody)}</span>}
                  </p>

                  <div className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--text-body)]">
                    {edu.details.map((detail) => (
                      <p key={detail.en}>{tr(detail)}</p>
                    ))}
                  </div>

                  {edu.highlights && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {edu.highlights.map((hl) => (
                        <span
                          key={hl.en}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-body)]"
                        >
                          {tr(hl)}
                        </span>
                      ))}
                    </div>
                  )}
                </TiltSpotlightCard>
              </div>
            ))}
          </div>
        </div>

        {/* Planned Academic Path */}
        <div className="mb-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <h3 className="font-mono text-xs text-[var(--text-muted)]">
            {ui.education.visionTitle}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_VISION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5"
              >
                <span className="font-mono text-xs text-[var(--accent-primary)]">{item.step}</span>
                <p className="mt-1 text-sm font-semibold text-[var(--text-heading)]">
                  {tr(item.label)}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {tr(item.note)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Recognition */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-3.5 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <Users className="h-4 w-4" />
              <h3>{ui.education.leadershipTitle}</h3>
            </div>
            <div className="space-y-3.5">
              {LEADERSHIP_ITEMS.map((item) => (
                <TiltSpotlightCard key={item.id} className="p-5">
                  <h4 className="text-sm font-semibold text-[var(--text-heading)]">
                    {tr(item.role)}
                  </h4>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {tr(item.institution)}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                    {tr(item.description)}
                  </p>
                </TiltSpotlightCard>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3.5 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <Award className="h-4 w-4" />
              <h3>{ui.education.achievementsTitle}</h3>
            </div>
            <div className="space-y-3.5">
              {ACHIEVEMENT_ITEMS.map((award) => (
                <TiltSpotlightCard key={award.id} className="p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {tr(award.category)}
                      </span>
                      <h4 className="mt-0.5 text-sm font-semibold text-[var(--text-heading)]">
                        {tr(award.title)}
                      </h4>
                      <p className="text-xs text-[var(--text-muted)]">{tr(award.issuer)}</p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{award.date}</span>
                  </div>
                </TiltSpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
