"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FreelanceDirectConnect,
  TeachingDirectConnect,
} from "@/components/booking/DirectInquiryCards";
import { cn } from "@/lib/utils";

export function BookingSection() {
  const { ui } = useLocale();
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

        {/* Clean Direct-Connect Card (Zero form filling required) */}
        <div className="glass-panel studio-card-rim rounded-2xl p-6 sm:p-8 lg:p-10">
          {activeTab === "teaching" ? <TeachingDirectConnect /> : <FreelanceDirectConnect />}
        </div>
      </div>
    </section>
  );
}
