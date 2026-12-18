"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import {
  FreelanceDirectConnect,
  TeachingDirectConnect,
} from "@/components/booking/DirectInquiryCards";
import {
  FacebookIcon,
  GitHubBrandIcon,
  GmailBrandIcon,
  InstagramIcon,
  WhatsAppBrandIcon,
  XSocialIcon,
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const { locale, ui, tr } = useLocale();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"teaching" | "freelance">("teaching");

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const socials = [
    {
      name: "GitHub",
      handle: "@Thaparithan",
      href: PROFILE.socials.github,
      icon: <GitHubBrandIcon className="h-4 w-4" />,
    },
    {
      name: "Instagram",
      handle: "@_zynor.ta_",
      href: PROFILE.socials.instagram,
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    {
      name: "X",
      handle: "@thaparithan_",
      href: PROFILE.socials.x,
      icon: <XSocialIcon className="h-3.5 w-3.5" />,
    },
    {
      name: "Facebook",
      handle: "Thaparithan",
      href: PROFILE.socials.facebook,
      icon: <FacebookIcon className="h-4 w-4" />,
    },
  ];

  const isTa = locale === "ta";

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <span id="booking" className="block scroll-mt-24" aria-hidden="true" />
      <span id="cv" className="block scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.contact.eyebrow}
          title={ui.contact.heading}
          subtitle={ui.contact.subtitle}
        />

        {/* Compact 1-Row Resume Bar */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:mb-8 sm:flex-row sm:items-center sm:px-5 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-heading)]">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--text-heading)]">{ui.cv.heading}</p>
              <p className="text-xs text-[var(--text-muted)]">
                {tr(PROFILE.educationStatusBadge)} ·{" "}
                {isTa ? "1-பக்க சுயவிவரம் (PDF)" : "1-Page Resume (PDF)"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <span>{ui.cv.openTabBtn}</span>
            </a>
            <a
              href={PROFILE.cvPath}
              download="Thangavel-Thaparithan-CV.pdf"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.cv.downloadBtn}</span>
            </a>
          </div>
        </div>

        {/* Direct Inquiry Switcher (Teaching | Freelance) */}
        <div className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={isTa ? "விசாரணைப் பிரிவுகள்" : "Inquiry channels"}
              className="grid w-full grid-cols-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:inline-flex sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "teaching"}
                onClick={() => setActiveTab("teaching")}
                className={cn(
                  "inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-[11px] font-medium leading-tight transition-colors sm:gap-2 sm:px-4 sm:text-xs",
                  activeTab === "teaching"
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                <span>{ui.booking.teachingTab}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "freelance"}
                onClick={() => setActiveTab("freelance")}
                className={cn(
                  "inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-[11px] font-medium leading-tight transition-colors sm:gap-2 sm:px-4 sm:text-xs",
                  activeTab === "freelance"
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>{ui.booking.freelanceTab}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[var(--text-muted)]">{ui.booking.dedicatedPagesLabel}</span>
              <Link
                href="/booking/teaching"
                className="inline-flex items-center gap-1 font-mono text-[var(--accent-primary)] hover:underline"
              >
                {ui.booking.openTeachingPage}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
              <Link
                href="/booking/freelance"
                className="inline-flex items-center gap-1 font-mono text-[var(--accent-primary)] hover:underline"
              >
                {ui.booking.openFreelancePage}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6">
            {activeTab === "teaching" ? <TeachingDirectConnect /> : <FreelanceDirectConnect />}
          </div>
        </div>

        {/* Dedicated Contact Cards */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          {/* Card 1: Engineering Roles & Tutoring */}
          <TiltSpotlightCard className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
              <span>{isTa ? "பணிகள் & கற்பித்தல்" : "Roles & Tutoring"}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {tr(PROFILE.location)}
              </span>
            </div>

            <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
              {isTa
                ? "மென்பொருள் பணிகள், பயிற்சி & கற்பித்தல்"
                : "Engineering Roles, Internships & Tutoring"}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-body)]">
              {isTa
                ? "மென்பொருள் பொறியியல் பயிற்சிகள், இளநிலை உருவாக்குநர் பணிகள் மற்றும் ICT/கணித வகுப்புகளுக்கான நேரடித் தொடர்பு."
                : "Direct WhatsApp and email for software engineering internships, junior developer roles, collaborations, and tutoring."}
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  key: "c-t-wa",
                  label: "WhatsApp",
                  value: `${PROFILE.contacts.teaching.whatsappDisplay} (${PROFILE.contacts.teaching.whatsappIntl})`,
                  copyText: PROFILE.contacts.teaching.whatsappDisplay,
                  href: PROFILE.contacts.teaching.whatsappUrl,
                  icon: <WhatsAppBrandIcon className="h-4 w-4" />,
                  external: true,
                },
                {
                  key: "c-t-e1",
                  label: isTa ? "மின்னஞ்சல் 01" : "Email 01",
                  value: PROFILE.contacts.teaching.emails[0],
                  copyText: PROFILE.contacts.teaching.emails[0],
                  href: `mailto:${PROFILE.contacts.teaching.emails[0]}`,
                  icon: <GmailBrandIcon className="h-4 w-4" />,
                },
                {
                  key: "c-t-e2",
                  label: isTa ? "மின்னஞ்சல் 02" : "Email 02",
                  value: PROFILE.contacts.teaching.emails[1],
                  copyText: PROFILE.contacts.teaching.emails[1],
                  href: `mailto:${PROFILE.contacts.teaching.emails[1]}`,
                  icon: <GmailBrandIcon className="h-4 w-4" />,
                },
              ].map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="block truncate text-sm font-medium text-[var(--text-heading)] hover:text-[var(--accent-primary)]"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.copyText)}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
                    >
                      {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      <span>{isCopied ? ui.contact.copied : ui.contact.copy}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5">
              <a
                href={PROFILE.contacts.teaching.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <WhatsAppBrandIcon className="h-4 w-4" />
                <span>{ui.contact.whatsappTeachingBtn}</span>
              </a>
            </div>
          </TiltSpotlightCard>

          {/* Card 2: Freelancing & Digital Services */}
          <TiltSpotlightCard className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
              <span>{isTa ? "சுயாதீன சேவைகள்" : "Freelancing & Services"}</span>
              <span>ZYNOR</span>
            </div>

            <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
              {isTa
                ? "சுயாதீன திட்டங்கள், வடிவமைப்பு & கல்வி ஆதரவு"
                : "Freelance Projects, Design & Academic Support"}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-body)]">
              {isTa
                ? "இணையதளங்கள், AI பணிப்பாய்வுகள், வடிவமைப்பு, MS Office மற்றும் Scholar Desk சேவைகளுக்கான நேரடித் தொடர்பு."
                : "Dedicated contact for websites, AI-assisted tools, visual design, MS Office formatting, and Scholar Desk inquiries."}
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  key: "c-f-wa",
                  label: isTa ? "சுயாதீன WhatsApp" : "Freelance WhatsApp",
                  value: `${PROFILE.contacts.freelance.whatsappDisplay} (${PROFILE.contacts.freelance.whatsappIntl})`,
                  copyText: PROFILE.contacts.freelance.whatsappDisplay,
                  href: PROFILE.contacts.freelance.whatsappUrl,
                  icon: <WhatsAppBrandIcon className="h-4 w-4" />,
                  external: true,
                },
                {
                  key: "c-f-em",
                  label: isTa ? "சுயாதீன மின்னஞ்சல்" : "Freelance Email",
                  value: PROFILE.contacts.freelance.email,
                  copyText: PROFILE.contacts.freelance.email,
                  href: `mailto:${PROFILE.contacts.freelance.email}`,
                  icon: <GmailBrandIcon className="h-4 w-4" />,
                },
                {
                  key: "c-f-sd",
                  label: isTa ? "கூட்டு முயற்சி தளம்" : "Collaborative Platform",
                  value: "scholar-desk-alpha.vercel.app",
                  copyText: PROFILE.scholarDeskUrl,
                  href: PROFILE.scholarDeskUrl,
                  icon: <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />,
                  external: true,
                },
              ].map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="block truncate text-sm font-medium text-[var(--text-heading)] hover:text-[var(--accent-primary)]"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.copyText)}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
                    >
                      {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      <span>{isCopied ? ui.contact.copied : ui.contact.copy}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5">
              <a
                href={PROFILE.contacts.freelance.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                <WhatsAppBrandIcon className="h-4 w-4" />
                <span>{ui.contact.whatsappFreelanceBtn}</span>
              </a>
            </div>
          </TiltSpotlightCard>
        </div>

        {/* Social Profiles */}
        <div className="mt-8">
          <p className="mb-3 font-mono text-xs text-[var(--text-muted)]">
            {ui.contact.socialsHeading}
          </p>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block min-w-0"
              >
                <TiltSpotlightCard className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                        {s.icon}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-heading)]">{s.name}</p>
                        <p className="font-mono text-xs text-[var(--text-muted)]">{s.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-heading)]" />
                  </div>
                </TiltSpotlightCard>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
