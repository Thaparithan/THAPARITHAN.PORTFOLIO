"use client";

import React from "react";
import Image from "next/image";
import { BookOpen, Check } from "lucide-react";
import { EXPERIENCE_TIMELINE, KDP_PUBLISHING } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";

export function ExperienceSection() {
  const { locale, ui, tr } = useLocale();

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.experience.eyebrow}
          title={ui.experience.heading}
          subtitle={ui.experience.subtitle}
        />

        {/* Clean Vertical Timeline */}
        <div className="relative space-y-4 border-l border-[var(--border-subtle)] pl-5 sm:space-y-5 sm:pl-8">
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.id} className="relative min-w-0">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full border border-[var(--border-glow)] bg-[var(--bg-primary)] sm:-left-[37px]"
              />
              <TiltSpotlightCard className="p-4 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                      {tr(item.role)}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {tr(item.organization)} · {tr(item.type)}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {tr(item.period)}
                  </span>
                </div>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3 text-sm text-[var(--text-body)]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                      <span>{tr(hl)}</span>
                    </li>
                  ))}
                </ul>
              </TiltSpotlightCard>
            </div>
          ))}
        </div>

        {/* Compact Amazon KDP Independent Publishing Block */}
        <div className="mt-8 sm:mt-10">
          <TiltSpotlightCard className="p-4 sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-4">
                {KDP_PUBLISHING.publishedBooks[0]?.coverImage && (
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <Image
                      src={KDP_PUBLISHING.publishedBooks[0].coverImage}
                      alt="My First Animals Coloring Book by zynor kids"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{tr(KDP_PUBLISHING.badge)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--text-heading)]">
                      {ui.kdp.authorLabel}: {KDP_PUBLISHING.authorName}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                    {tr(KDP_PUBLISHING.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)]">
                    {tr(KDP_PUBLISHING.intro)}
                  </p>
                </div>
              </div>
            </div>

            {/* Compact 3-Column List of 6 Completed Titles */}
            <div className="mt-5 grid gap-2.5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {KDP_PUBLISHING.publishedBooks.map((book, idx) => (
                <div
                  key={book.title}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3.5 py-3"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>{locale === "ta" ? `நூல் 0${idx + 1}` : `0${idx + 1}`}</span>
                    <span>{tr(book.status)}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--text-heading)]">
                    {book.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{tr(book.subtitle)}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
              {tr(KDP_PUBLISHING.catalogNote)}
            </p>
          </TiltSpotlightCard>
        </div>
      </div>
    </section>
  );
}
