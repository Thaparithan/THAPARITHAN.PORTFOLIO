"use client";

import React from "react";
import { LEGACY_SECTION, ZYNOR_ROADMAP_STAGES } from "@/data/journey";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GlobalTrajectoryArc } from "@/components/ui/GlobalTrajectoryArc";
import { cn } from "@/lib/utils";

export function JourneyVisionSection() {
  const { ui, tr } = useLocale();

  return (
    <section
      id="journey"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.journey.eyebrow}
          title={ui.journey.heading}
          subtitle={ui.journey.subtitle}
        />

        {/* Compact 4-Stage Post-HND Roadmap Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ZYNOR_ROADMAP_STAGES.map((stage) => (
            <TiltSpotlightCard key={stage.code} className="flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                  {stage.code}
                </span>
                <span
                  className={cn(
                    "rounded-md border px-2 py-0.5 font-mono text-[11px]",
                    stage.status === "current"
                      ? "border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)]"
                  )}
                >
                  {tr(stage.statusLabel)}
                </span>
              </div>

              <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                {tr(stage.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                {tr(stage.description)}
              </p>
            </TiltSpotlightCard>
          ))}
        </div>

        {/* Single Grounded Long-Term Direction Card + Subtle Trajectory Arc */}
        <div className="mt-6 min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-7">
          <div className="max-w-3xl">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
              {tr(LEGACY_SECTION.heading)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
              {tr(LEGACY_SECTION.lead)}
            </p>
          </div>

          <div className="mt-5">
            <GlobalTrajectoryArc caption={ui.journey.mapCaption} />
          </div>

          <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
            {tr(LEGACY_SECTION.futureGoalNotice)}
          </p>
        </div>
      </div>
    </section>
  );
}
