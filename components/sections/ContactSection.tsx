"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Github,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { FacebookIcon, InstagramIcon, XSocialIcon } from "@/components/ui/SocialIcons";

const INPUT_CLASS =
  "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition focus:border-[#00E5FF] focus:outline-none";

export function ContactSection() {
  const { ui, tr } = useLocale();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot
  });
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
    referenceId?: string;
  }>({ type: "idle", message: "" });

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.error || "Failed to send message. Please check your inputs and try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message,
        referenceId: data.referenceId,
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending message. Please reach out directly via WhatsApp or email.",
      });
    }
  };

  const channels = [
    {
      key: "teaching-wa",
      label: "Teaching & General · WhatsApp",
      value: `${PROFILE.contacts.teaching.whatsappDisplay} (${PROFILE.contacts.teaching.whatsappIntl})`,
      copyText: PROFILE.contacts.teaching.whatsappDisplay,
      href: PROFILE.contacts.teaching.whatsappUrl,
      icon: GraduationCap,
      copyable: true,
      external: true,
    },
    {
      key: "teaching-email-1",
      label: "Teaching & General · Email 01",
      value: PROFILE.contacts.teaching.emails[0],
      href: `mailto:${PROFILE.contacts.teaching.emails[0]}`,
      icon: Mail,
      copyable: true,
    },
    {
      key: "teaching-email-2",
      label: "Teaching & General · Email 02",
      value: PROFILE.contacts.teaching.emails[1],
      href: `mailto:${PROFILE.contacts.teaching.emails[1]}`,
      icon: Mail,
      copyable: true,
    },
    {
      key: "freelance-wa",
      label: "Freelancing · WhatsApp",
      value: `${PROFILE.contacts.freelance.whatsappDisplay} (${PROFILE.contacts.freelance.whatsappIntl})`,
      copyText: PROFILE.contacts.freelance.whatsappDisplay,
      href: PROFILE.contacts.freelance.whatsappUrl,
      icon: Briefcase,
      copyable: true,
      external: true,
    },
    {
      key: "freelance-email",
      label: "Freelancing · Email",
      value: PROFILE.contacts.freelance.email,
      href: `mailto:${PROFILE.contacts.freelance.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      key: "location",
      label: "Location",
      value: tr(PROFILE.location),
      icon: MapPin,
      copyable: false,
    },
  ];

  const socials = [
    {
      name: "GitHub",
      handle: "@Thaparithan",
      href: PROFILE.socials.github,
      icon: <Github className="h-4 w-4" />,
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
      icon: <XSocialIcon className="h-4 w-4" />,
    },
    {
      name: "Facebook",
      handle: "Thaparithan",
      href: PROFILE.socials.facebook,
      icon: <FacebookIcon className="h-4 w-4" />,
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

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels + Verified Social Links */}
          <div className="space-y-3.5 lg:col-span-5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              const isCopied = copiedKey === ch.key;
              return (
                <TiltSpotlightCard key={ch.key} accent="cyan" maxTilt={3.5} className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {ch.label}
                        </p>
                        {ch.href ? (
                          <a
                            href={ch.href}
                            target={ch.external ? "_blank" : undefined}
                            rel={ch.external ? "noopener noreferrer" : undefined}
                            className="block truncate text-xs font-semibold text-[var(--text-heading)] transition hover:text-[#00E5FF] sm:text-sm"
                          >
                            {ch.value}
                          </a>
                        ) : (
                          <p className="truncate text-xs font-semibold text-[var(--text-heading)] sm:text-sm">
                            {ch.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {ch.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(ch.key, ch.copyText || ch.value)}
                        aria-label={`Copy ${ch.label}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-body)] transition hover:border-cyan-400/50 hover:text-[var(--text-heading)]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10B981]" />
                            <span className="text-[#10B981]">{ui.contact.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{ui.contact.copy}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </TiltSpotlightCard>
              );
            })}

            {/* Dual WhatsApp CTAs */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <a
                href={PROFILE.contacts.teaching.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-3 text-xs font-semibold text-violet-800 transition hover:bg-violet-500/25 dark:text-violet-200"
              >
                <MessageCircle className="h-4 w-4 text-[#A78BFA]" />
                <span>{ui.contact.whatsappTeachingBtn}</span>
              </a>
              <a
                href={PROFILE.contacts.freelance.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-3 py-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-500/25 dark:text-emerald-200"
              >
                <MessageCircle className="h-4 w-4 text-[#10B981]" />
                <span>{ui.contact.whatsappFreelanceBtn}</span>
              </a>
            </div>

            {/* Verified Social Profiles Grid */}
            <div className="glass-panel rounded-2xl p-4">
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {ui.contact.socialsHeading}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3 text-xs transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                  >
                    <span className="text-[#0095B3] dark:text-[#00E5FF]">{s.icon}</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--text-heading)]">{s.name}</p>
                      <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                        {s.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[var(--text-heading)]">
              {ui.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
                    {ui.contact.nameLabel} *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
                    {ui.contact.emailLabel} *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
                  {ui.contact.subjectLabel} *
                </label>
                <input
                  id="c-subject"
                  type="text"
                  required
                  minLength={3}
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship / Junior Role / Project Collaboration"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
                  {ui.contact.messageLabel} *
                </label>
                <textarea
                  id="c-message"
                  rows={6}
                  required
                  minLength={10}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className={INPUT_CLASS}
                />
              </div>

              {status.type === "error" && (
                <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-200">
                  {status.message}
                </div>
              )}

              {status.type === "success" && (
                <div role="status" className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-800 dark:text-emerald-200">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                    <span>
                      Message Sent{status.referenceId ? ` · Ref: ${status.referenceId}` : ""}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed">{status.message}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[var(--text-muted)]">{ui.contact.privacyNote}</p>
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-[#050814] transition hover:brightness-110 disabled:opacity-60"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{ui.contact.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{ui.contact.sendBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
