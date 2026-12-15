"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FREELANCE_SERVICE_OPTIONS, TEACHING_BOOKING_OPTIONS } from "@/data/booking";
import { useLocale } from "@/hooks/useLocale";
import { GmailBrandIcon, WhatsAppBrandIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function TeachingDirectConnect() {
  const { locale, ui, tr } = useLocale();
  const [selectedId, setSelectedId] = useState(TEACHING_BOOKING_OPTIONS[0].id);
  const [copied, setCopied] = useState<string | null>(null);

  const selected =
    TEACHING_BOOKING_OPTIONS.find((o) => o.id === selectedId) || TEACHING_BOOKING_OPTIONS[0];

  const waMessage = encodeURIComponent(
    `Hello Thaparithan, I would like to inquire about Teaching / Tutoring for: ${selected.label.en}.`
  );
  const mailSubject = encodeURIComponent(`Teaching Inquiry — ${selected.label.en}`);
  const mailBody = encodeURIComponent(
    `Hello Thaparithan,\n\nI would like to inquire about tutoring for: ${selected.label.en}.\n\nStudent Grade/Level:\nPreferred Language (English/Tamil):\nTopics / Notes:\n`
  );

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p>{ui.booking.notAutoConfirmed}</p>
      </div>

      {/* Interactive Subject Track Selector (Tap to pre-fill WhatsApp / Email) */}
      <div>
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#A78BFA]">
          {locale === "ta"
            ? "பாடம் / கற்றல் பிரிவைத் தேர்ந்தெடுக்கவும்"
            : "Select Subject / Learning Track"}
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {TEACHING_BOOKING_OPTIONS.map((opt) => {
            const active = opt.id === selectedId;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedId(opt.id)}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition",
                  active
                    ? "border-[#00E5FF] bg-cyan-500/15 shadow-[0_0_24px_rgba(0,229,255,0.14)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 hover:border-cyan-400/40"
                )}
              >
                <p className="text-xs font-bold text-[var(--text-heading)] sm:text-sm">
                  {tr(opt.label)}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#0095B3] dark:text-[#00E5FF]">
                  {tr(opt.level)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Direct Teaching Actions */}
      <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.07] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#A78BFA]">
            <GraduationCap className="h-4 w-4" />
            <span>{ui.booking.directTeachingChannel}</span>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {locale === "ta" ? "தேர்ந்தெடுக்கப்பட்டது:" : "Selected:"} {tr(selected.label)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`${PROFILE.contacts.teaching.whatsappUrl}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-5 py-2.5 text-xs font-bold text-[#050814] shadow-[0_0_26px_rgba(16,185,129,0.28)] transition hover:brightness-110 sm:text-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/95 p-0.5 shadow-sm">
              <WhatsAppBrandIcon className="h-3.5 w-3.5" />
            </span>
            <span>WhatsApp ({PROFILE.contacts.teaching.whatsappDisplay})</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.teaching.emails[0]}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
          >
            <GmailBrandIcon className="h-4 w-4" />
            <span>{PROFILE.contacts.teaching.emails[0]}</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.teaching.emails[1]}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
          >
            <GmailBrandIcon className="h-4 w-4" />
            <span>{PROFILE.contacts.teaching.emails[1]}</span>
          </a>
        </div>

        {/* Quick Copy Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px]">
          {[
            { key: "t-wa", label: PROFILE.contacts.teaching.whatsappDisplay },
            { key: "t-e1", label: PROFILE.contacts.teaching.emails[0] },
            { key: "t-e2", label: PROFILE.contacts.teaching.emails[1] },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => copyValue(item.key, item.label)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1.5 text-xs text-[var(--text-body)] transition hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
            >
              {copied === item.key ? (
                <Check className="h-3 w-3 text-[#10B981]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copied === item.key ? ui.contact.copied : item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FreelanceDirectConnect() {
  const { locale, ui, tr } = useLocale();
  const [selectedId, setSelectedId] = useState(FREELANCE_SERVICE_OPTIONS[0].id);
  const [copied, setCopied] = useState<string | null>(null);

  const selected =
    FREELANCE_SERVICE_OPTIONS.find((o) => o.id === selectedId) || FREELANCE_SERVICE_OPTIONS[0];

  const waMessage = encodeURIComponent(
    `Hello Thaparithan, I would like to inquire about your Freelance / Digital Service: ${selected.label.en}.`
  );
  const mailSubject = encodeURIComponent(`Freelance Service Inquiry — ${selected.label.en}`);
  const mailBody = encodeURIComponent(
    `Hello Thaparithan,\n\nI would like to inquire about: ${selected.label.en}.\n\nProject Details:\nTarget Timeline:\n`
  );

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
        <p>{ui.booking.academicIntegrityCheck}</p>
      </div>

      {/* Interactive Service Selector */}
      <div>
        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
          {locale === "ta"
            ? "சுயாதீன / டிஜிட்டல் சேவையைத் தேர்ந்தெடுக்கவும்"
            : "Select Freelance / Digital Service"}
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {FREELANCE_SERVICE_OPTIONS.map((opt) => {
            const active = opt.id === selectedId;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedId(opt.id)}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition",
                  active
                    ? "border-[#10B981] bg-emerald-500/15 shadow-[0_0_24px_rgba(16,185,129,0.14)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 hover:border-emerald-400/40"
                )}
              >
                <p className="text-xs font-bold text-[var(--text-heading)] sm:text-sm">
                  {tr(opt.label)}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {tr(opt.description)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Direct Freelance Actions */}
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
            <Briefcase className="h-4 w-4" />
            <span>{ui.booking.directFreelanceChannel}</span>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {locale === "ta" ? "தேர்ந்தெடுக்கப்பட்டது:" : "Selected:"} {tr(selected.label)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`${PROFILE.contacts.freelance.whatsappUrl}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-5 py-2.5 text-xs font-bold text-[#050814] shadow-[0_0_26px_rgba(16,185,129,0.28)] transition hover:brightness-110 sm:text-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/95 p-0.5 shadow-sm">
              <WhatsAppBrandIcon className="h-3.5 w-3.5" />
            </span>
            <span>WhatsApp ({PROFILE.contacts.freelance.whatsappDisplay})</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.freelance.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
          >
            <GmailBrandIcon className="h-4 w-4" />
            <span>{PROFILE.contacts.freelance.email}</span>
          </a>

          <a
            href={PROFILE.scholarDeskUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-5 py-3 text-xs font-semibold text-[#6D28D9] transition hover:bg-violet-500/20 dark:text-[#A78BFA]"
          >
            <span>Scholar Desk</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Quick Copy Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px]">
          {[
            { key: "f-wa", label: PROFILE.contacts.freelance.whatsappDisplay },
            { key: "f-em", label: PROFILE.contacts.freelance.email },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => copyValue(item.key, item.label)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1.5 text-xs text-[var(--text-body)] transition hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
            >
              {copied === item.key ? (
                <Check className="h-3 w-3 text-[#10B981]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copied === item.key ? ui.contact.copied : item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
