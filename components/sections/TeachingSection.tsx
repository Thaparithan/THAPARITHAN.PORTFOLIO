"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Globe2, GraduationCap, School } from "lucide-react";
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
    <section
      id="teaching"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.teaching.eyebrow}
          title={tr(TEACHING_SECTION.title)}
          subtitle={tr(TEACHING_SECTION.intro)}
        />

        {/* 4 Educational Domain Cards */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          {TEACHING_SECTION.cards.map((card) => {
            const Icon = CARD_ICON[card.id as keyof typeof CARD_ICON] || FileText;
            return (
              <TiltSpotlightCard key={card.id} className="h-full p-4 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tr(card.badge)}</span>
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                  {tr(card.title)}
                </h3>

                <div className="mt-4 space-y-3.5">
                  {card.subjects.map((sub) => (
                    <div
                      key={sub.name.en}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4"
                    >
                      <h4 className="text-sm font-semibold text-[var(--text-heading)]">
                        {tr(sub.name)}
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {sub.points.map((pt) => (
                          <li
                            key={pt.en}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-body)] sm:text-sm"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            <span>{tr(pt)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </TiltSpotlightCard>
            );
          })}
        </div>

        {/* 5-Step Teaching Process */}
        <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:mt-6 sm:p-6">
          <h3 className="font-mono text-xs font-medium text-[var(--text-muted)]">
            {ui.teaching.processHeading}
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TEACHING_SECTION.notesProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5"
              >
                <span className="font-mono text-xs text-[var(--accent-primary)]">{item.step}</span>
                <h4 className="mt-1.5 text-sm font-semibold text-[var(--text-heading)]">
                  {tr(item.title)}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                  {tr(item.text)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Authored Study Guides & Papers */}
        <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:mt-6 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-medium text-[var(--text-muted)]">
              {locale === "ta"
                ? "சுயமாக உருவாக்கிய பாட வழிகாட்டிகள் & வினாத்தாள்கள்"
                : "Authored Study Guides & Assessment Papers"}
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {locale === "ta"
                ? "பல்கலைக்கழகம் · பாடசாலை & முன்பள்ளி"
                : "University · School & Early Childhood"}
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-3">
            {TEACHING_SECTION.authoredMaterials.map((mat) => (
              <div
                key={mat.title.en}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4"
              >
                <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                  {tr(mat.badge)}
                </span>
                <h4 className="mt-1.5 text-sm font-semibold text-[var(--text-heading)]">
                  {tr(mat.title)}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-body)]">
                  {tr(mat.summary)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Teaching Contact + Approach */}
        <div className="mt-5 grid gap-4 sm:mt-6 sm:gap-5 lg:grid-cols-12">
          <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 lg:col-span-7">
            <blockquote className="text-base font-medium leading-relaxed text-[var(--text-heading)] sm:text-lg">
              &ldquo;{tr(TEACHING_SECTION.philosophyQuote)}&rdquo;
            </blockquote>

            <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5 sm:p-4">
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                {ui.teaching.directContactLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                <a
                  href={PROFILE.contacts.teaching.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
                >
                  <WhatsAppBrandIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{PROFILE.contacts.teaching.whatsappDisplay}</span>
                </a>
                {PROFILE.contacts.teaching.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
                  >
                    <GmailBrandIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{email}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <p className="text-xs text-[var(--text-muted)]">{ui.teaching.bookCtaSub}</p>
              <Link
                href="/booking/teaching"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>{ui.teaching.bookCta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 lg:col-span-5">
            <div>
              <h3 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                {ui.teaching.strengthsHeading}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {TEACHING_SECTION.strengths.map((strength) => (
                  <span
                    key={strength.en}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-heading)]"
                  >
                    {tr(strength)}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-5 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
              {tr(TEACHING_SECTION.disclaimer)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
