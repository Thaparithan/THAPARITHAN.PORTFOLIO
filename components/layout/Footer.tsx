"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ExternalLink, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { ZynorLogo } from "@/components/ui/ZynorLogo";
import {
  FacebookIcon,
  GitHubBrandIcon,
  GmailBrandIcon,
  InstagramIcon,
  WhatsAppBrandIcon,
  XSocialIcon,
} from "@/components/ui/SocialIcons";

export function Footer() {
  const { locale, ui, tr } = useLocale();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialItems = [
    { href: PROFILE.socials.github, label: "GitHub", icon: <GitHubBrandIcon className="h-4 w-4" /> },
    { href: PROFILE.socials.instagram, label: "Instagram", icon: <InstagramIcon className="h-4 w-4" /> },
    { href: PROFILE.socials.x, label: "X", icon: <XSocialIcon className="h-3.5 w-3.5" /> },
    { href: PROFILE.socials.facebook, label: "Facebook", icon: <FacebookIcon className="h-4 w-4" /> },
  ];

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-1.5">
                <ZynorLogo variant="mark" className="h-7 w-7" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[var(--text-heading)]">
                  {PROFILE.signature}
                </p>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0095B3] dark:text-[#00E5FF]">
                  {PROFILE.personalIdentity}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-body)]">
              {ui.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
              <span>{tr(PROFILE.location)}</span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-heading)]">
              {ui.footer.quickNav}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {[
                { href: "/#home", label: ui.nav.home },
                { href: "/#about", label: ui.nav.about },
                { href: "/#projects", label: ui.nav.projects },
                { href: "/#skills", label: ui.nav.skills },
                { href: "/#experience", label: ui.nav.experience },
                { href: "/#education", label: ui.nav.education },
                { href: "/#journey", label: ui.nav.journey },
                { href: "/#contact", label: ui.nav.contact },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-body)] transition hover:text-[#00E5FF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms & Systems */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-heading)]">
              {ui.footer.initiatives}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="text-[var(--text-body)] transition hover:text-[#00E5FF]">
                  {ui.nav.blog}
                </Link>
              </li>
              <li>
                <Link
                  href="/booking/teaching"
                  className="text-[var(--text-body)] transition hover:text-[#00E5FF]"
                >
                  {ui.booking.teachingTab}
                </Link>
              </li>
              <li>
                <Link
                  href="/booking/freelance"
                  className="text-[var(--text-body)] transition hover:text-[#00E5FF]"
                >
                  {ui.booking.freelanceTab}
                </Link>
              </li>
              <li>
                <a
                  href={PROFILE.scholarDeskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-body)] transition hover:text-[#00E5FF]"
                >
                  Scholar Desk
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-body)] transition hover:text-[#00E5FF]"
                >
                  {ui.nav.downloadCv}
                </a>
              </li>
            </ul>
          </div>

          {/* Dedicated Contact Channels */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-heading)]">
              {ui.footer.connect}
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                  {locale === "ta" ? "கற்பித்தல்" : "Teaching"}
                </p>
                <a
                  href={PROFILE.contacts.teaching.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-2 text-[var(--text-heading)] hover:text-[#10B981]"
                >
                  <WhatsAppBrandIcon className="h-4 w-4" />
                  <span>{PROFILE.contacts.teaching.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.contacts.teaching.emails[0]}`}
                  className="mt-1 flex items-center gap-2 text-[var(--text-body)] hover:text-[#00E5FF]"
                >
                  <GmailBrandIcon className="h-4 w-4" />
                  <span className="truncate">{PROFILE.contacts.teaching.emails[0]}</span>
                </a>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
                  {locale === "ta" ? "சுயாதீன சேவைகள்" : "Freelancing"}
                </p>
                <a
                  href={PROFILE.contacts.freelance.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-2 text-[var(--text-heading)] hover:text-[#10B981]"
                >
                  <WhatsAppBrandIcon className="h-4 w-4" />
                  <span>{PROFILE.contacts.freelance.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.contacts.freelance.email}`}
                  className="mt-1 flex items-center gap-2 text-[var(--text-body)] hover:text-[#00E5FF]"
                >
                  <GmailBrandIcon className="h-4 w-4" />
                  <span className="truncate">{PROFILE.contacts.freelance.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p>{ui.footer.copyright}</p>
            <p className="font-mono text-[11px]">{ui.footer.domainNote}</p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            {ui.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
