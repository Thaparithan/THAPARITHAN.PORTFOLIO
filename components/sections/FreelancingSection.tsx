"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FREELANCING_SECTION } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GmailBrandIcon, WhatsAppBrandIcon } from "@/components/ui/SocialIcons";

export function FreelancingSection() {
  const { ui, tr } = useLocale();

  return (
    <section
      id="services"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.freelance.eyebrow}
          title={tr(FREELANCING_SECTION.title)}
          subtitle={tr(FREELANCING_SECTION.subtitle)}
        />

        {/* Direct Freelance Contact Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono text-[var(--text-muted)]">
              {ui.freelance.directContactLabel}:
            </span>
            <a
              href={PROFILE.contacts.freelance.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
            >
              <WhatsAppBrandIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{PROFILE.contacts.freelance.whatsappDisplay}</span>
            </a>
            <a
              href={`mailto:${PROFILE.contacts.freelance.email}`}
              className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
            >
              <GmailBrandIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{PROFILE.contacts.freelance.email}</span>
            </a>
          </div>
          <Link
            href="/booking/freelance"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
          >
            <span>{ui.freelance.requestServiceCta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Service Scope Cards */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          <TiltSpotlightCard className="h-full p-4 sm:p-6">
            <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
              {ui.freelance.aiServicesTitle}
            </h3>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {FREELANCING_SECTION.aiServices.map((svc) => (
                <li
                  key={svc.en}
                  className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3 text-sm text-[var(--text-body)]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                  <span>{tr(svc)}</span>
                </li>
              ))}
            </ul>
          </TiltSpotlightCard>

          <TiltSpotlightCard className="flex h-full flex-col justify-between p-4 sm:p-6">
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                {ui.freelance.academicTitle}
              </h3>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {FREELANCING_SECTION.academicSupport.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3 text-sm text-[var(--text-body)]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span>{tr(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {tr(FREELANCING_SECTION.academicIntegrityNotice)}
            </p>
          </TiltSpotlightCard>
        </div>

        {/* Scholar Desk Platform Card */}
        <div className="mt-6">
          <TiltSpotlightCard className="overflow-hidden">
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:col-span-5 lg:aspect-auto lg:h-full lg:border-r lg:border-b-0">
                <Image
                  src={FREELANCING_SECTION.scholarDesk.screenshot}
                  alt="Scholar Desk — Academic and Digital Services Platform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 p-4 sm:p-7 lg:col-span-7">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {tr(FREELANCING_SECTION.scholarDesk.badge)}
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-[var(--text-heading)]">
                  {ui.freelance.scholarTitle}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                  {tr(FREELANCING_SECTION.scholarDesk.description)}
                </p>

                <p className="mt-2.5 font-mono text-xs text-[var(--text-muted)]">
                  {tr(FREELANCING_SECTION.scholarDesk.note)}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={FREELANCING_SECTION.scholarDesk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    <span>{ui.freelance.visitScholarDesk}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <Link
                    href="/booking/freelance"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
                  >
                    <span>{ui.freelance.requestServiceCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </TiltSpotlightCard>
        </div>

        {/* Demonstrated Skills */}
        <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="font-mono text-xs text-[var(--text-muted)]">
            {ui.freelance.skillsTitle}
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {FREELANCING_SECTION.demonstratedSkills.map((skill) => (
              <span
                key={skill.en}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs text-[var(--text-heading)]"
              >
                {tr(skill)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
