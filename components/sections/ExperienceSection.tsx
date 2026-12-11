"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { EXPERIENCE_TIMELINE, KDP_PUBLISHING } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";

const DOT_COLOR = {
  cyan: "bg-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.7)]",
  violet: "bg-[#7C3AED] shadow-[0_0_16px_rgba(124,58,237,0.7)]",
  emerald: "bg-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.7)]",
};

export function ExperienceSection() {
  const { ui, tr } = useLocale();

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.experience.eyebrow}
          title={ui.experience.heading}
          subtitle={ui.experience.subtitle}
          accent="emerald"
        />

        {/* Animated Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-[17px] before:w-[2px] before:bg-gradient-to-b before:from-[#00E5FF] before:via-[#7C3AED] before:to-[#10B981] sm:before:left-[23px]">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative pl-12 sm:pl-16"
            >
              <span
                aria-hidden="true"
                className={`absolute top-7 left-[11px] h-3.5 w-3.5 rounded-full sm:left-[17px] ${DOT_COLOR[item.accent]}`}
              />
              <TiltSpotlightCard accent={item.accent} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-[11px] font-semibold text-[#0095B3] dark:text-[#00E5FF]">
                        <Briefcase className="h-3 w-3" />
                        {tr(item.type)}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {tr(item.period)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-heading)] sm:text-2xl">
                      {tr(item.role)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                      {tr(item.organization)}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 p-3.5 text-sm text-[var(--text-body)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{tr(hl)}</span>
                    </li>
                  ))}
                </ul>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Amazon KDP — Independent Publishing (Clearly Separate From Software Projects) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-16"
        >
          <TiltSpotlightCard accent="violet" className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#A78BFA]">
                  <BookOpen className="h-3.5 w-3.5" />
                  {tr(KDP_PUBLISHING.badge)}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
                  {tr(KDP_PUBLISHING.title)}
                </h3>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                  {ui.kdp.authorLabel}
                </p>
                <p className="font-display text-lg font-bold text-[var(--text-heading)]">
                  {KDP_PUBLISHING.authorName}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
              {tr(KDP_PUBLISHING.intro)}
            </p>

            <div className="mt-6">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {ui.kdp.activitiesTitle}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {KDP_PUBLISHING.activities.map((activity) => (
                  <div
                    key={activity.en}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5 text-sm text-[var(--text-body)]"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span>{tr(activity)}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/35 px-4 py-3 font-mono text-xs text-[var(--text-muted)]">
              {tr(KDP_PUBLISHING.catalogNote)}
            </p>
          </TiltSpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
