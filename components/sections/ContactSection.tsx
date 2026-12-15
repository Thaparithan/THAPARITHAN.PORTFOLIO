"use client";

import React, { useState } from "react";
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
  FacebookIcon,
  GitHubBrandIcon,
  GmailBrandIcon,
  InstagramIcon,
  WhatsAppBrandIcon,
  XSocialIcon,
} from "@/components/ui/SocialIcons";

export function ContactSection() {
  const { ui, tr } = useLocale();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.contact.eyebrow}
          title={ui.contact.heading}
          subtitle={ui.contact.subtitle}
          accent="cyan"
        />

        {/* Two Dedicated Direct Contact Hubs (Zero Form-Filling Friction) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: Teaching & General Direct Contact */}
          <TiltSpotlightCard accent="violet" maxTilt={3.5} className="studio-card-rim p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                <GraduationCap className="h-3.5 w-3.5" />
                TEACHING & GENERAL
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
                {tr(PROFILE.location)}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
              Teaching, Internships & Collaboration
            </h3>
            <p className="mt-2 text-sm text-[var(--text-body)]">
              Direct WhatsApp and email lines for ICT & Mathematics classes, university tutoring,
              software engineering internships, and junior developer roles.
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
                  label: "Email 01",
                  value: PROFILE.contacts.teaching.emails[0],
                  copyText: PROFILE.contacts.teaching.emails[0],
                  href: `mailto:${PROFILE.contacts.teaching.emails[0]}`,
                  icon: <GmailBrandIcon className="h-5 w-5" />,
                },
                {
                  key: "c-t-e2",
                  label: "Email 02",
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
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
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
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-body)] transition hover:border-cyan-400/50 hover:text-[var(--text-heading)]"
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
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-3.5 text-sm font-bold text-[#050814] transition hover:brightness-110"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 p-1 shadow-sm">
                  <WhatsAppBrandIcon className="h-4 w-4" />
                </span>
                <span>{ui.contact.whatsappTeachingBtn}</span>
              </a>
            </div>
          </TiltSpotlightCard>

          {/* Card 2: Freelancing & Digital Services Direct Contact */}
          <TiltSpotlightCard accent="emerald" maxTilt={3.5} className="studio-card-rim p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <Briefcase className="h-3.5 w-3.5" />
                FREELANCING & DIGITAL SERVICES
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0095B3] dark:text-[#00E5FF]">
                <Sparkles className="h-3.5 w-3.5" />
                ZYNOR
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
              Freelance Projects, Design & Academic Support
            </h3>
            <p className="mt-2 text-sm text-[var(--text-body)]">
              Dedicated business contact for websites, AI-assisted workflows, logos, posters,
              Word/Excel/PowerPoint formatting, and Scholar Desk digital services.
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  key: "c-f-wa",
                  label: "Freelance WhatsApp",
                  value: `${PROFILE.contacts.freelance.whatsappDisplay} (${PROFILE.contacts.freelance.whatsappIntl})`,
                  copyText: PROFILE.contacts.freelance.whatsappDisplay,
                  href: PROFILE.contacts.freelance.whatsappUrl,
                  icon: <WhatsAppBrandIcon className="h-5 w-5" />,
                  external: true,
                },
                {
                  key: "c-f-em",
                  label: "Freelance Email",
                  value: PROFILE.contacts.freelance.email,
                  copyText: PROFILE.contacts.freelance.email,
                  href: `mailto:${PROFILE.contacts.freelance.email}`,
                  icon: <GmailBrandIcon className="h-5 w-5" />,
                },
                {
                  key: "c-f-sd",
                  label: "Collaborative Platform",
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
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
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
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-body)] transition hover:border-emerald-400/50 hover:text-[var(--text-heading)]"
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
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-5 py-3.5 text-sm font-bold text-[#050814] transition hover:brightness-110"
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
                <TiltSpotlightCard accent={s.accent} maxTilt={5} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl border transition group-hover:scale-105 ${s.badgeClass}`}>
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
