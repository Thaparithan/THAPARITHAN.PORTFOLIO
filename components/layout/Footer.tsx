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
    {
      href: PROFILE.socials.instagram,
      label: "Instagram",
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    { href: PROFILE.socials.x, label: "X", icon: <XSocialIcon className="h-3.5 w-3.5" /> },
    {
      href: PROFILE.socials.facebook,
      label: "Facebook",
      icon: <FacebookIcon className="h-4 w-4" />,
    },
  ];

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identity */}
          <div className="min-w-0 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5">
                <ZynorLogo variant="mark" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                  {PROFILE.signature}
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {PROFILE.personalIdentity}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-body)]">
              {ui.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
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
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="min-w-0">
            <h3 className="font-mono text-xs font-medium text-[var(--text-heading)]">
              {ui.footer.quickNav}
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-2 text-sm">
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
                    className="text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="min-w-0">
            <h3 className="font-mono text-xs font-medium text-[var(--text-heading)]">
              {ui.footer.initiatives}
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li>
                <Link
                  href="/blog"
                  className="text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
                >
                  {ui.nav.blog}
                </Link>
              </li>
              <li>
                <Link
                  href="/booking/teaching"
                  className="text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
                >
                  {ui.booking.teachingTab}
                </Link>
              </li>
              <li>
                <Link
                  href="/booking/freelance"
                  className="text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
                >
                  {ui.booking.freelanceTab}
                </Link>
              </li>
              <li>
                <a
                  href={PROFILE.scholarDeskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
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
                  className="text-[var(--text-body)] transition-colors hover:text-[var(--text-heading)]"
                >
                  {ui.nav.downloadCv}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="min-w-0">
            <h3 className="font-mono text-xs font-medium text-[var(--text-heading)]">
              {ui.footer.connect}
            </h3>
            <div className="mt-3.5 space-y-2.5 text-xs">
              <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {locale === "ta" ? "கற்பித்தல் & பணிகள்" : "Roles & Teaching"}
                </p>
                <a
                  href={PROFILE.contacts.teaching.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-2 text-[var(--text-heading)] hover:text-[var(--accent-primary)]"
                >
                  <WhatsAppBrandIcon className="h-3.5 w-3.5" />
                  <span>{PROFILE.contacts.teaching.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.contacts.teaching.emails[0]}`}
                  className="mt-1 flex items-center gap-2 text-[var(--text-body)] hover:text-[var(--accent-primary)]"
                >
                  <GmailBrandIcon className="h-3.5 w-3.5" />
                  <span className="truncate">{PROFILE.contacts.teaching.emails[0]}</span>
                </a>
              </div>

              <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {locale === "ta" ? "சுயாதீன சேவைகள்" : "Freelancing"}
                </p>
                <a
                  href={PROFILE.contacts.freelance.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-2 text-[var(--text-heading)] hover:text-[var(--accent-primary)]"
                >
                  <WhatsAppBrandIcon className="h-3.5 w-3.5" />
                  <span>{PROFILE.contacts.freelance.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.contacts.freelance.email}`}
                  className="mt-1 flex items-center gap-2 text-[var(--text-body)] hover:text-[var(--accent-primary)]"
                >
                  <GmailBrandIcon className="h-3.5 w-3.5" />
                  <span className="truncate">{PROFILE.contacts.freelance.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>{ui.footer.copyright}</p>
            <span aria-hidden="true">·</span>
            <p className="font-mono text-[11px]">{ui.footer.domainNote}</p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{ui.footer.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
