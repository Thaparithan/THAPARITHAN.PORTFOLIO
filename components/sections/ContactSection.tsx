"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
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

/**
 * Unified Direct Contact, Teaching & Freelance Booking Hub
 * Consolidates #booking + #contact cleanly with 100% EN/தமிழ் translation.
 */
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
      // Clipboard fallback ignored cleanly
    }
  };

  const socials = [
    {
      name: "GitHub",
      handle: "@Thaparithan",
      href: PROFILE.socials.github,
      icon: <GitHubBrandIcon className="h-5 w-5" />,
      accent: "cyan" as const,
      badgeClass: "border-slate-400/25 bg-slate-500/10",
    },
    {
      name: "Instagram",
      handle: "@_zynor.ta_",
      href: PROFILE.socials.instagram,
      icon: <InstagramIcon className="h-5 w-5" />,
      accent: "violet" as const,
      badgeClass: "border-pink-500/30 bg-pink-500/10",
    },
    {
      name: "X",
      handle: "@thaparithan_",
      href: PROFILE.socials.x,
      icon: <XSocialIcon className="h-4 w-4" />,
      accent: "cyan" as const,
      badgeClass: "border-slate-400/25 bg-slate-500/10",
    },
    {
      name: "Facebook",
      handle: "Thaparithan",
      href: PROFILE.socials.facebook,
      icon: <FacebookIcon className="h-5 w-5" />,
      accent: "emerald" as const,
      badgeClass: "border-blue-500/30 bg-blue-500/10",
    },
  ];

  const isTa = locale === "ta";

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      {/* Preserve #booking anchor seamlessly right above the integrated Booking switcher */}
      <span id="booking" className="block scroll-mt-28" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.contact.eyebrow}
          title={ui.contact.heading}
          subtitle={ui.contact.subtitle}
          accent="cyan"
        />

        {/* Integrated Direct Booking Switcher (Teaching | Freelancing) — responsive 360px safe */}
        <div className="mb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={isTa ? "முன்பதிவு சேவைத் தேர்வு" : "Booking Inquiry Systems"}
              className="flex w-full flex-wrap rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 backdrop-blur-xl sm:inline-flex sm:w-auto sm:flex-nowrap"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "teaching"}
                onClick={() => setActiveTab("teaching")}
                className={cn(
                  "inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:flex-initial sm:px-5 sm:text-sm",
                  activeTab === "teaching"
                    ? "bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-[#050814]"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                <GraduationCap className="h-4 w-4 shrink-0" />
                <span>{ui.booking.teachingTab}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "freelance"}
                onClick={() => setActiveTab("freelance")}
                className={cn(
                  "inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:flex-initial sm:px-5 sm:text-sm",
                  activeTab === "freelance"
                    ? "bg-gradient-to-r from-[#10B981] to-[#00E5FF] text-[#050814]"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                <Briefcase className="h-4 w-4 shrink-0" />
                <span>{ui.booking.freelanceTab}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[var(--text-muted)]">{ui.booking.dedicatedPagesLabel}</span>
              <Link
                href="/booking/teaching"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#0095B3] hover:underline dark:text-[#00E5FF]"
              >
                {ui.booking.openTeachingPage}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/booking/freelance"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#059669] hover:underline dark:text-[#10B981]"
              >
                {ui.booking.openFreelancePage}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="glass-panel studio-card-rim rounded-2xl p-6 sm:p-8">
            {activeTab === "teaching" ? <TeachingDirectConnect /> : <FreelanceDirectConnect />}
          </div>
        </div>

        {/* Two Dedicated Direct Contact Hubs (100% Bilingual) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: Teaching, Hiring & General */}
          <TiltSpotlightCard accent="violet" maxTilt={3} className="studio-card-rim p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                <GraduationCap className="h-3.5 w-3.5" />
                {isTa ? "கற்பித்தல் & வேலை வாய்ப்பு" : "HIRING, TEACHING & GENERAL"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
                {tr(PROFILE.location)}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
              {isTa
                ? "மென்பொருள் பணிகள், பயிற்சி & கற்பித்தல்"
                : "Engineering Roles, Internships & Tutoring"}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-body)]">
              {isTa
                ? "மென்பொருள் பொறியியல் பயிற்சிகள், இளநிலை உருவாக்குநர் பணிகள், ICT & கணித வகுப்புகள் மற்றும் பல்கலைக்கழக வழிகாட்டலுக்கான நேரடித் தொடர்பு."
                : "Direct WhatsApp and email lines for software engineering internships, junior developer roles, collaborations, and ICT/Mathematics tutoring."}
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  key: "c-t-wa",
                  label: "WhatsApp",
                  value: `${PROFILE.contacts.teaching.whatsappDisplay} (${PROFILE.contacts.teaching.whatsappIntl})`,
                  copyText: PROFILE.contacts.teaching.whatsappDisplay,
                  href: PROFILE.contacts.teaching.whatsappUrl,
                  icon: <WhatsAppBrandIcon className="h-5 w-5" />,
                  external: true,
                },
                {
                  key: "c-t-e1",
                  label: isTa ? "மின்னஞ்சல் 01" : "Email 01",
                  value: PROFILE.contacts.teaching.emails[0],
                  copyText: PROFILE.contacts.teaching.emails[0],
                  href: `mailto:${PROFILE.contacts.teaching.emails[0]}`,
                  icon: <GmailBrandIcon className="h-5 w-5" />,
                },
                {
                  key: "c-t-e2",
                  label: isTa ? "மின்னஞ்சல் 02" : "Email 02",
                  value: PROFILE.contacts.teaching.emails[1],
                  copyText: PROFILE.contacts.teaching.emails[1],
                  href: `mailto:${PROFILE.contacts.teaching.emails[1]}`,
                  icon: <GmailBrandIcon className="h-5 w-5" />,
                },
              ].map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="block truncate text-sm font-semibold text-[var(--text-heading)] hover:text-[#00E5FF]"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.copyText)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-body)] transition hover:border-cyan-400/50 hover:text-[var(--text-heading)]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{isCopied ? ui.contact.copied : ui.contact.copy}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href={PROFILE.contacts.teaching.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-3.5 text-sm font-bold text-[#050814] transition hover:brightness-110"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 p-1 shadow-sm">
                  <WhatsAppBrandIcon className="h-4 w-4" />
                </span>
                <span>{ui.contact.whatsappTeachingBtn}</span>
              </a>
            </div>
          </TiltSpotlightCard>

          {/* Card 2: Freelancing & Digital Services */}
          <TiltSpotlightCard accent="emerald" maxTilt={3} className="studio-card-rim p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <Briefcase className="h-3.5 w-3.5" />
                {isTa ? "சுயாதீன & டிஜிட்டல் சேவைகள்" : "FREELANCING & DIGITAL SERVICES"}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#0095B3] dark:text-[#00E5FF]">
                <Sparkles className="h-3.5 w-3.5" />
                ZYNOR
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
              {isTa
                ? "சுயாதீன திட்டங்கள், வடிவமைப்பு & கல்வி ஆதரவு"
                : "Freelance Projects, Design & Academic Support"}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-body)]">
              {isTa
                ? "இணையதளங்கள், AI பணிப்பாய்வுகள், சின்னங்கள், சுவரொட்டிகள், Word/Excel/PowerPoint வடிவமைப்பு மற்றும் Scholar Desk சேவைகளுக்கான நேரடி வணிகத் தொடர்பு."
                : "Dedicated business contact for websites, AI-assisted workflows, logos, posters, Word/Excel/PowerPoint formatting, and Scholar Desk digital services."}
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  key: "c-f-wa",
                  label: isTa ? "சுயாதீன WhatsApp" : "Freelance WhatsApp",
                  value: `${PROFILE.contacts.freelance.whatsappDisplay} (${PROFILE.contacts.freelance.whatsappIntl})`,
                  copyText: PROFILE.contacts.freelance.whatsappDisplay,
                  href: PROFILE.contacts.freelance.whatsappUrl,
                  icon: <WhatsAppBrandIcon className="h-5 w-5" />,
                  external: true,
                },
                {
                  key: "c-f-em",
                  label: isTa ? "சுயாதீன மின்னஞ்சல்" : "Freelance Email",
                  value: PROFILE.contacts.freelance.email,
                  copyText: PROFILE.contacts.freelance.email,
                  href: `mailto:${PROFILE.contacts.freelance.email}`,
                  icon: <GmailBrandIcon className="h-5 w-5" />,
                },
                {
                  key: "c-f-sd",
                  label: isTa ? "கூட்டு முயற்சி தளம்" : "Collaborative Platform",
                  value: "scholar-desk-alpha.vercel.app",
                  copyText: PROFILE.scholarDeskUrl,
                  href: PROFILE.scholarDeskUrl,
                  icon: <ExternalLink className="h-4 w-4 text-[#10B981]" />,
                  external: true,
                },
              ].map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="block truncate text-sm font-semibold text-[var(--text-heading)] hover:text-[#10B981]"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.copyText)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-body)] transition hover:border-emerald-400/50 hover:text-[var(--text-heading)]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{isCopied ? ui.contact.copied : ui.contact.copy}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href={PROFILE.contacts.freelance.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-5 py-3.5 text-sm font-bold text-[#050814] transition hover:brightness-110"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 p-1 shadow-sm">
                  <WhatsAppBrandIcon className="h-4 w-4" />
                </span>
                <span>{ui.contact.whatsappFreelanceBtn}</span>
              </a>
            </div>
          </TiltSpotlightCard>
        </div>

        {/* Verified Social Profiles Showcase */}
        <div className="mt-8">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
            {ui.contact.socialsHeading}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <TiltSpotlightCard accent={s.accent} maxTilt={4} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition group-hover:scale-105 ${s.badgeClass}`}
                      >
                        {s.icon}
                      </span>
                      <div>
                        <p className="font-display text-base font-bold text-[var(--text-heading)]">
                          {s.name}
                        </p>
                        <p className="font-mono text-xs text-[var(--text-muted)]">{s.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00E5FF]" />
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
