"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Globe2,
  GraduationCap,
  Info,
  Lightbulb,
  Quote,
  School,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { TEACHING_SECTION } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GmailBrandIcon, WhatsAppBrandIcon } from "@/components/ui/SocialIcons";

const CARD_ICON = {
  "school-education": School,
  "university-education": GraduationCap,
  "international-tamil": Globe2,
  "multidisciplinary-learning": FileText,
} as const;

export function TeachingSection() {
  const { locale, ui, tr } = useLocale();

  return (
    <section id="teaching" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.teaching.eyebrow}
          title={tr(TEACHING_SECTION.title)}
          subtitle={tr(TEACHING_SECTION.intro)}
          accent="violet"
        />

        {/* Role Strip */}
        <div className="mb-10 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-2.5">
          <BookOpen className="h-4 w-4 shrink-0 text-[#6D28D9] dark:text-[#A78BFA]" />
          <span className="font-mono text-xs font-semibold text-[var(--text-heading)]">
            {tr(TEACHING_SECTION.roleTitle)}
          </span>
        </div>

        {/* 4 Interactive Educational Domain Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {TEACHING_SECTION.cards.map((card, idx) => {
            const Icon = CARD_ICON[card.id as keyof typeof CARD_ICON] || BookOpen;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltSpotlightCard accent={card.accent} className="h-full p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0095B3] dark:text-[#00E5FF]">
                      <Icon className="h-3.5 w-3.5" />
                      {tr(card.badge)}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-heading)]">
                    {tr(card.title)}
                  </h3>

                  <div className="mt-5 space-y-5">
                    {card.subjects.map((sub) => (
                      <div
                        key={sub.name.en}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4"
                      >
                        <h4 className="font-display text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                          {tr(sub.name)}
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {sub.points.map((pt) => (
                            <li
                              key={pt.en}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-body)] sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                              <span>{tr(pt)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* 5-Step Student-Notes-First Teaching Method */}
        <div className="glass-panel mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#0095B3] dark:text-[#00E5FF]">
            <Lightbulb className="h-4 w-4" />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              {ui.teaching.processHeading}
            </h3>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEACHING_SECTION.notesProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4"
              >
                <span className="font-mono text-xs font-bold text-[#00E5FF]">{item.step}</span>
                <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-heading)]">
                  {tr(item.title)}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-body)]">
                  {tr(item.text)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Original Authored Study Guides & Assessment Design */}
        <div className="glass-panel mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#6D28D9] dark:text-[#A78BFA]">
              <FileText className="h-4 w-4" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                {locale === "ta"
                  ? "சுயமாக உருவாக்கிய பாட வழிகாட்டிகள் & வினாத்தாள் வடிவமைப்பு"
                  : "Original Authored Study Guides & Assessment Design"}
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {locale === "ta"
                ? "பல்கலைக்கழக வழிகாட்டிகள் · பாடசாலை & மாண்டிசோரி தாள்கள்"
                : "University Guides · School & Montessori Papers"}
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {TEACHING_SECTION.authoredMaterials.map((mat) => (
              <div
                key={mat.title.en}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-5"
              >
                <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0095B3] dark:text-[#00E5FF]">
                  {tr(mat.badge)}
                </span>
                <h4 className="mt-2.5 font-display text-sm font-bold text-[var(--text-heading)]">
                  {tr(mat.title)}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)]">
                  {tr(mat.summary)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Quote + Direct Teaching Contact + Strengths */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-500/12 via-cyan-500/[0.06] to-transparent p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
            <Quote className="h-6 w-6 text-[#A78BFA]" />
            <blockquote className="mt-4 font-display text-lg font-semibold leading-relaxed text-[var(--text-heading)] sm:text-xl">
              &ldquo;{tr(TEACHING_SECTION.philosophyQuote)}&rdquo;
            </blockquote>

            {/* Direct Teaching Channels */}
            <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA]">
                {ui.teaching.directContactLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5 text-xs">
                <a
                  href={PROFILE.contacts.teaching.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <WhatsAppBrandIcon className="h-4 w-4" />
                  WhatsApp: {PROFILE.contacts.teaching.whatsappDisplay}
                </a>
                {PROFILE.contacts.teaching.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                  >
                    <GmailBrandIcon className="h-4 w-4" />
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs font-semibold text-[var(--text-heading)]">
                {ui.teaching.bookCtaSub}
              </p>
              <Link
                href="/booking/teaching"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-[#050814] transition hover:brightness-110"
              >
                <span>{ui.teaching.bookCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
              {ui.teaching.strengthsHeading}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {TEACHING_SECTION.strengths.map((strength) => (
                <span
                  key={strength.en}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1.5 text-xs font-medium text-[var(--text-heading)]"
                >
                  {tr(strength)}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-start gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
              <p>{tr(TEACHING_SECTION.disclaimer)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
