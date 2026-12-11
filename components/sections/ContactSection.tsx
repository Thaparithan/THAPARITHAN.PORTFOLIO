"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";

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
        message: "Network error while sending message. Please try emailing thaparithan29@gmail.com directly.",
      });
    }
  };

  const channels = [
    {
      key: "email",
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      key: "phone",
      label: "Phone / WhatsApp",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`,
      icon: Phone,
      copyable: true,
    },
    {
      key: "github",
      label: "GitHub",
      value: `github.com/${PROFILE.githubUsername}`,
      href: PROFILE.githubUrl,
      icon: Github,
      copyable: true,
      copyText: PROFILE.githubUrl,
      external: true,
    },
    {
      key: "location",
      label: "Location",
      value: tr(PROFILE.location),
      icon: MapPin,
      copyable: false,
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
          {/* Left Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              const isCopied = copiedKey === ch.key;
              return (
                <TiltSpotlightCard key={ch.key} accent="cyan" maxTilt={4} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {ch.label}
                        </p>
                        {ch.href ? (
                          <a
                            href={ch.href}
                            target={ch.external ? "_blank" : undefined}
                            rel={ch.external ? "noopener noreferrer" : undefined}
                            className="block truncate text-sm font-semibold text-[var(--text-heading)] transition hover:text-[#00E5FF]"
                          >
                            {ch.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-semibold text-[var(--text-heading)]">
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
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-body)] transition hover:border-cyan-400/50 hover:text-[var(--text-heading)]"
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

            {/* WhatsApp Direct CTA */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-4 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-500/25 dark:text-emerald-200"
            >
              <MessageCircle className="h-5 w-5 text-[#10B981]" />
              <span>
                {ui.contact.whatsappBtn} ({PROFILE.phone})
              </span>
            </a>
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
                  rows={5}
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
