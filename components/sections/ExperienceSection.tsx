"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookMarked, BookOpen, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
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
  const { locale, ui, tr } = useLocale();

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

            {/* Verified 6-Book ZYNOR KIDS Catalog */}
            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#A78BFA]">
                  {locale === "ta"
                    ? "ZYNOR KIDS — 6 பூர்த்தியான KDP கல்விப் புத்தகங்கள்"
                    : "ZYNOR KIDS — 6 Completed KDP Educational Books"}
                </p>
                <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  {locale === "ta"
                    ? "வண்ணம் தீட்டல் · எழுத்துகள் · கணிதம் · கையெழுத்து"
                    : "Coloring Books · Alphabet · Math · Handwriting"}
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                {/* Featured Real Cover Card: My First Animals Coloring Book */}
                {KDP_PUBLISHING.publishedBooks[0] && (
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-violet-500/[0.06] to-transparent sm:flex-row lg:col-span-5 lg:flex-col">
                    {KDP_PUBLISHING.publishedBooks[0].coverImage && (
                      <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#050814] sm:w-44 lg:aspect-[4/3] lg:w-full">
                        <Image
                          src={KDP_PUBLISHING.publishedBooks[0].coverImage}
                          alt="My First Animals Coloring Book by ZYNOR KIDS"
                          fill
                          sizes="(max-width: 1024px) 100vw, 35vw"
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <span className="inline-block rounded-full border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                          {tr(KDP_PUBLISHING.publishedBooks[0].status)}
                        </span>
                        <h4 className="mt-2 font-display text-base font-bold text-[var(--text-heading)]">
                          {KDP_PUBLISHING.publishedBooks[0].title}
                        </h4>
                        <p className="mt-1 text-xs text-[var(--text-body)]">
                          {tr(KDP_PUBLISHING.publishedBooks[0].subtitle)}
                        </p>
                      </div>
                      <p className="mt-3 font-mono text-[10px] text-[var(--text-muted)]">
                        {KDP_PUBLISHING.publishedBooks[0].format}
                      </p>
                    </div>
                  </div>
                )}

                {/* Remaining 5 Verified Titles */}
                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {KDP_PUBLISHING.publishedBooks.slice(1).map((book, idx) => (
                    <div
                      key={book.title}
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4 transition hover:border-violet-400/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#A78BFA]">
                            <BookMarked className="h-3.5 w-3.5" />
                            {locale === "ta" ? `நூல் 0${idx + 2}` : `BOOK 0${idx + 2}`}
                          </span>
                          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                            {tr(book.status)}
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-sm font-bold text-[var(--text-heading)]">
                          {book.title}
                        </h4>
                        <p className="mt-1 text-xs text-[var(--text-body)]">
                          {tr(book.subtitle)}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-[var(--border-subtle)] pt-2 font-mono text-[10px] text-[var(--text-muted)]">
                        {book.format}
                      </p>
                    </div>
                  ))}
                </div>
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
