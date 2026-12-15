"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, Mail, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FREELANCE_SERVICE_OPTIONS, TEACHING_BOOKING_OPTIONS } from "@/data/booking";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FreelanceRequestForm, TeachingBookingForm } from "@/components/booking/BookingForms";
import { cn } from "@/lib/utils";

export function BookingSection() {
  const { ui, tr } = useLocale();
  const [activeTab, setActiveTab] = useState<"teaching" | "freelance">("teaching");

  return (
    <section id="booking" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.booking.eyebrow}
          title={ui.booking.heading}
          subtitle={ui.booking.subtitle}
          accent="cyan"
        />

        {/* Dual Independent System Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Booking Inquiry Systems"
            className="inline-flex rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 backdrop-blur-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "teaching"}
              onClick={() => setActiveTab("teaching")}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition sm:text-sm",
                activeTab === "teaching"
                  ? "bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-[#050814]"
                  : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
              )}
            >
              <GraduationCap className="h-4 w-4" />
              <span>{ui.booking.teachingTab}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "freelance"}
              onClick={() => setActiveTab("freelance")}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition sm:text-sm",
                activeTab === "freelance"
                  ? "bg-gradient-to-r from-[#10B981] to-[#00E5FF] text-[#050814]"
                  : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
              )}
            >
              <Briefcase className="h-4 w-4" />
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

        {/* Active Inquiry System Panel */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Context, Dedicated Direct Contacts & Options */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-4">
            {activeTab === "teaching" ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  SYSTEM 01 · EDUCATION
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
                  {ui.booking.teachingTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                  {ui.booking.teachingDesc}
                </p>

                {/* Dedicated Teaching WhatsApp & Dual Emails */}
                <div className="mt-5 rounded-xl border border-violet-500/25 bg-violet-500/[0.07] p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6D28D9] dark:text-[#A78BFA]">
                    {ui.booking.directTeachingChannel}
                  </p>
                  <div className="mt-2.5 space-y-2 text-xs">
                    <a
                      href={PROFILE.contacts.teaching.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>WhatsApp: {PROFILE.contacts.teaching.whatsappDisplay}</span>
                    </a>
                    {PROFILE.contacts.teaching.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="flex items-center gap-2 font-mono text-[var(--text-heading)] hover:text-[#00E5FF]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
                        <span className="truncate">{email}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {TEACHING_BOOKING_OPTIONS.map((opt) => (
                    <div
                      key={opt.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3"
                    >
                      <p className="text-xs font-semibold text-[var(--text-heading)]">
                        {tr(opt.label)}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#0095B3] dark:text-[#00E5FF]">
                        {tr(opt.level)}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  SYSTEM 02 · DIGITAL SERVICES
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)]">
                  {ui.booking.freelanceTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                  {ui.booking.freelanceDesc}
                </p>

                {/* Dedicated Freelancing WhatsApp & Email */}
                <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
                    {ui.booking.directFreelanceChannel}
                  </p>
                  <div className="mt-2.5 space-y-2 text-xs">
                    <a
                      href={PROFILE.contacts.freelance.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>WhatsApp: {PROFILE.contacts.freelance.whatsappDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${PROFILE.contacts.freelance.email}`}
                      className="flex items-center gap-2 font-mono text-[var(--text-heading)] hover:text-[#00E5FF]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
                      <span className="truncate">{PROFILE.contacts.freelance.email}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {FREELANCE_SERVICE_OPTIONS.map((opt) => (
                    <div
                      key={opt.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3"
                    >
                      <p className="text-xs font-semibold text-[var(--text-heading)]">
                        {tr(opt.label)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {tr(opt.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right Form Container */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-8">
            {activeTab === "teaching" ? <TeachingBookingForm /> : <FreelanceRequestForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
