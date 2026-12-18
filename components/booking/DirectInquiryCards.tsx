"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Info } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FREELANCE_SERVICE_OPTIONS, TEACHING_BOOKING_OPTIONS } from "@/data/booking";
import { useLocale } from "@/hooks/useLocale";
import { GmailBrandIcon, WhatsAppBrandIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function TeachingDirectConnect() {
  const { locale, ui, tr } = useLocale();
  const [selectedId, setSelectedId] = useState(TEACHING_BOOKING_OPTIONS[0].id);
  const [copied, setCopied] = useState<string | null>(null);
  const isTa = locale === "ta";

  const selected =
    TEACHING_BOOKING_OPTIONS.find((o) => o.id === selectedId) || TEACHING_BOOKING_OPTIONS[0];

  const selectedText = tr(selected.label);

  const waMessage = encodeURIComponent(
    isTa
      ? `வணக்கம் தபரிதன், கற்பித்தல் / பயிற்சி தொடர்பாக விசாரிக்க விரும்புகிறேன்: ${selectedText}.`
      : `Hello Thaparithan, I would like to inquire about tutoring for: ${selectedText}.`
  );
  const mailSubject = encodeURIComponent(
    isTa ? `கற்பித்தல் விசாரணை — ${selectedText}` : `Teaching Inquiry — ${selectedText}`
  );
  const mailBody = encodeURIComponent(
    isTa
      ? `வணக்கம் தபரிதன்,\n\nநான் பின்வரும் பாடப் பிரிவுக்கான கற்பித்தல் குறித்து விசாரிக்க விரும்புகிறேன்: ${selectedText}.\n\nதரம் / நிலை:\nவிருப்ப மொழி (தமிழ்/ஆங்கிலம்):\nதலைப்புகள் / குறிப்புகள்:\n`
      : `Hello Thaparithan,\n\nI would like to inquire about tutoring for: ${selectedText}.\n\nStudent Grade/Level:\nPreferred Language (English/Tamil):\nTopics / Notes:\n`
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
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-body)]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
        <p>{ui.booking.notAutoConfirmed}</p>
      </div>

      {/* Subject Track Selector */}
      <div>
        <p className="mb-2.5 font-mono text-xs text-[var(--text-muted)]">
          {isTa ? "பாடம் / கற்றல் பிரிவைத் தேர்ந்தெடுக்கவும்" : "Select Subject / Learning Track"}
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
                  "rounded-lg border p-3.5 text-left transition-colors",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-secondary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-glow)]"
                )}
              >
                <p className="text-sm font-medium text-[var(--text-heading)]">{tr(opt.label)}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {tr(opt.level)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Direct Teaching Actions */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="font-medium text-[var(--text-heading)]">
            {ui.booking.directTeachingChannel}
          </span>
          <span className="text-[var(--text-muted)]">
            {isTa ? "தேர்வு:" : "Selected:"} {selectedText}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`${PROFILE.contacts.teaching.whatsappUrl}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full min-h-[40px] items-center gap-2 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:px-4 sm:text-sm"
          >
            <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">WhatsApp ({PROFILE.contacts.teaching.whatsappDisplay})</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.teaching.emails[0]}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex max-w-full min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)] sm:px-4"
          >
            <GmailBrandIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{PROFILE.contacts.teaching.emails[0]}</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.teaching.emails[1]}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex max-w-full min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)] sm:px-4"
          >
            <GmailBrandIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{PROFILE.contacts.teaching.emails[1]}</span>
          </a>
        </div>

        {/* Quick Copy Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs">
          {[
            { key: "t-wa", label: PROFILE.contacts.teaching.whatsappDisplay },
            { key: "t-e1", label: PROFILE.contacts.teaching.emails[0] },
            { key: "t-e2", label: PROFILE.contacts.teaching.emails[1] },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => copyValue(item.key, item.label)}
              className="inline-flex max-w-full min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
            >
              {copied === item.key ? (
                <Check className="h-3 w-3 shrink-0" />
              ) : (
                <Copy className="h-3 w-3 shrink-0" />
              )}
              <span className="truncate">{copied === item.key ? ui.contact.copied : item.label}</span>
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
  const isTa = locale === "ta";

  const selected =
    FREELANCE_SERVICE_OPTIONS.find((o) => o.id === selectedId) || FREELANCE_SERVICE_OPTIONS[0];

  const selectedText = tr(selected.label);

  const waMessage = encodeURIComponent(
    isTa
      ? `வணக்கம் தபரிதன், சுயாதீன / டிஜிட்டல் சேவை தொடர்பாக விசாரிக்க விரும்புகிறேன்: ${selectedText}.`
      : `Hello Thaparithan, I would like to inquire about your freelance service: ${selectedText}.`
  );
  const mailSubject = encodeURIComponent(
    isTa ? `சுயாதீன சேவை விசாரணை — ${selectedText}` : `Freelance Service Inquiry — ${selectedText}`
  );
  const mailBody = encodeURIComponent(
    isTa
      ? `வணக்கம் தபரிதன்,\n\nநான் பின்வரும் சேவை குறித்து விசாரிக்க விரும்புகிறேன்: ${selectedText}.\n\nதிட்ட விவரங்கள்:\nஇலக்குக் காலம்:\n`
      : `Hello Thaparithan,\n\nI would like to inquire about: ${selectedText}.\n\nProject Details:\nTarget Timeline:\n`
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
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-body)]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
        <p>{ui.booking.academicIntegrityCheck}</p>
      </div>

      {/* Service Selector */}
      <div>
        <p className="mb-2.5 font-mono text-xs text-[var(--text-muted)]">
          {isTa ? "சுயாதீன / டிஜிட்டல் சேவையைத் தேர்ந்தெடுக்கவும்" : "Select Freelance / Digital Service"}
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
                  "rounded-lg border p-3.5 text-left transition-colors",
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--bg-secondary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-glow)]"
                )}
              >
                <p className="text-sm font-medium text-[var(--text-heading)]">{tr(opt.label)}</p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{tr(opt.description)}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Direct Freelance Actions */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="font-medium text-[var(--text-heading)]">
            {ui.booking.directFreelanceChannel}
          </span>
          <span className="text-[var(--text-muted)]">
            {isTa ? "தேர்வு:" : "Selected:"} {selectedText}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`${PROFILE.contacts.freelance.whatsappUrl}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full min-h-[40px] items-center gap-2 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:px-4 sm:text-sm"
          >
            <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">WhatsApp ({PROFILE.contacts.freelance.whatsappDisplay})</span>
          </a>

          <a
            href={`mailto:${PROFILE.contacts.freelance.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex max-w-full min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)] sm:px-4"
          >
            <GmailBrandIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{PROFILE.contacts.freelance.email}</span>
          </a>

          <a
            href={PROFILE.scholarDeskUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--accent-primary)] transition-colors hover:border-[var(--border-glow)] sm:px-4"
          >
            <span>Scholar Desk</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        {/* Quick Copy Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5 font-mono text-xs">
          {[
            { key: "f-wa", label: PROFILE.contacts.freelance.whatsappDisplay },
            { key: "f-em", label: PROFILE.contacts.freelance.email },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => copyValue(item.key, item.label)}
              className="inline-flex max-w-full min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
            >
              {copied === item.key ? (
                <Check className="h-3 w-3 shrink-0" />
              ) : (
                <Copy className="h-3 w-3 shrink-0" />
              )}
              <span className="truncate">{copied === item.key ? ui.contact.copied : item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
