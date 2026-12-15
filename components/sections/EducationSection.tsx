"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookMarked,
  Calendar,
  Compass,
  GraduationCap,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACADEMIC_VISION_STEPS,
  ACHIEVEMENT_ITEMS,
  EDUCATION_TIMELINE,
  HND_CURRICULUM_SEMESTERS,
  LEADERSHIP_ITEMS,
} from "@/data/education";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { cn } from "@/lib/utils";

const STATUS_STYLE = {
  "completed-awaited":
    "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  upcoming: "border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-300",
  completed: "border-cyan-500/35 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]",
};

export function EducationSection() {
  const { locale, ui, tr } = useLocale();

  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.education.eyebrow}
          title={ui.education.heading}
          subtitle={ui.education.subtitle}
          accent="cyan"
        />

        {/* Academic Timeline */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-2 text-[#0095B3] dark:text-[#00E5FF]">
            <GraduationCap className="h-4 w-4" />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              {ui.education.timelineTitle}
            </h3>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={cn(edu.id === "hnd-se" && "lg:col-span-2")}
              >
                <TiltSpotlightCard
                  accent={
                    edu.statusType === "completed-awaited"
                      ? "emerald"
                      : edu.statusType === "upcoming"
                        ? "violet"
                        : "cyan"
                  }
                  className="h-full p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-wide",
                        STATUS_STYLE[edu.statusType]
                      )}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {tr(edu.statusBadge)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5" />
                      {tr(edu.period)}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-xl font-bold text-[var(--text-heading)] sm:text-2xl">
                    {tr(edu.title)}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#0095B3] dark:text-[#00E5FF]">
                    {tr(edu.institution)}
                    {edu.awardingBody && (
                      <span className="text-[var(--text-muted)]">
                        {" "}
                        · {tr(edu.awardingBody)}
                      </span>
                    )}
                  </p>

                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-body)]">
                    {edu.details.map((detail) => (
                      <p key={detail.en}>{tr(detail)}</p>
                    ))}
                  </div>

                  {edu.highlights && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.highlights.map((hl) => (
                        <span
                          key={hl.en}
                          className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-[var(--text-heading)]"
                        >
                          {tr(hl)}
                        </span>
                      ))}
                    </div>
                  )}

                  {edu.id === "hnd-se" && (
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                      <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
                        {locale === "ta"
                          ? "16 / 16 பூர்த்தியான HND பாடத்தொகுதிகள் · 4 பருவங்கள்"
                          : "16 / 16 Completed HND Modules · 4 Semesters"}
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {HND_CURRICULUM_SEMESTERS.map((sem) => (
                          <div
                            key={sem.semester}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                                {sem.semester}
                              </span>
                            </div>
                            <p className="mt-1 font-display text-xs font-bold text-[var(--text-heading)]">
                              {tr(sem.title)}
                            </p>
                            <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[var(--text-body)]">
                              {sem.modules.map((mod) => (
                                <li key={mod} className="flex items-start gap-1.5">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#10B981]" />
                                  <span>{mod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Long-Term Academic Roadmap (Future Aspirations) */}
        <div className="glass-panel mb-14 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#6D28D9] dark:text-[#A78BFA]">
            <Compass className="h-4 w-4" />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              {ui.education.visionTitle}
            </h3>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_VISION_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-4"
              >
                <span className="font-mono text-xs font-bold text-[#00E5FF]">{item.step}</span>
                <p className="mt-2 font-display text-base font-bold text-[var(--text-heading)]">
                  {tr(item.label)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {tr(item.note)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Achievements Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Leadership */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2 text-[#0095B3] dark:text-[#00E5FF]">
              <Users className="h-4 w-4" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                {ui.education.leadershipTitle}
              </h3>
            </div>
            <div className="space-y-4">
              {LEADERSHIP_ITEMS.map((item) => (
                <TiltSpotlightCard key={item.id} accent="cyan" className="p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[#00E5FF]">
                      <BookMarked className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-[var(--text-heading)]">
                        {tr(item.role)}
                      </h4>
                      <p className="text-xs font-medium text-[#0095B3] dark:text-[#00E5FF]">
                        {tr(item.institution)}
                      </p>
                      <p className="mt-2 text-sm text-[var(--text-body)]">
                        {tr(item.description)}
                      </p>
                    </div>
                  </div>
                </TiltSpotlightCard>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2 text-[#059669] dark:text-[#10B981]">
              <Trophy className="h-4 w-4" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                {ui.education.achievementsTitle}
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {ACHIEVEMENT_ITEMS.map((award) => (
                <TiltSpotlightCard key={award.id} accent={award.accent} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-[#10B981]">
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {tr(award.category)}
                        </span>
                        <h4 className="mt-0.5 font-display text-base font-bold text-[var(--text-heading)]">
                          {tr(award.title)}
                        </h4>
                        <p className="text-xs text-[var(--text-body)]">{tr(award.issuer)}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1 font-mono text-xs font-semibold text-[var(--text-heading)]">
                      {award.date}
                    </span>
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
