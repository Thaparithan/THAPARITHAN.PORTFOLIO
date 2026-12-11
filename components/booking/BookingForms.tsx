"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { FREELANCE_SERVICE_OPTIONS, TEACHING_BOOKING_OPTIONS } from "@/data/booking";
import { useLocale } from "@/hooks/useLocale";

interface FormResponseState {
  type: "idle" | "submitting" | "success" | "error";
  message: string;
  referenceId?: string;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-muted)] transition focus:border-[#00E5FF] focus:outline-none";

export function TeachingBookingForm() {
  const { ui, tr } = useLocale();
  const [status, setStatus] = useState<FormResponseState>({ type: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    category: TEACHING_BOOKING_OPTIONS[0].id,
    medium: "English",
    location: "",
    schedule: "",
    details: "",
    website: "", // Honeypot
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting", message: "" });

    try {
      const res = await fetch("/api/inquiries/teaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.error || "Unable to submit your inquiry right now. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message,
        referenceId: data.referenceId,
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        category: TEACHING_BOOKING_OPTIONS[0].id,
        medium: "English",
        location: "",
        schedule: "",
        details: "",
        website: "",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending inquiry. Please try again or contact directly.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p>{ui.booking.notAutoConfirmed}</p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="teaching-website">Website</label>
        <input
          id="teaching-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="t-name" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.name} *
          </label>
          <input
            id="t-name"
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Student or parent full name"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="t-email" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.email} *
          </label>
          <input
            id="t-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="t-phone" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.phone} *
          </label>
          <input
            id="t-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+94 7X XXX XXXX"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="t-category" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.category} *
          </label>
          <select
            id="t-category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={INPUT_CLASS}
          >
            {TEACHING_BOOKING_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-slate-900 text-slate-100">
                {tr(opt.label)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="t-medium" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.medium}
          </label>
          <select
            id="t-medium"
            value={form.medium}
            onChange={(e) => setForm({ ...form, medium: e.target.value })}
            className={INPUT_CLASS}
          >
            <option value="English" className="bg-slate-900 text-slate-100">
              English
            </option>
            <option value="Tamil" className="bg-slate-900 text-slate-100">
              தமிழ் (Tamil)
            </option>
            <option value="Bilingual (English & Tamil)" className="bg-slate-900 text-slate-100">
              English & தமிழ்
            </option>
          </select>
        </div>
        <div>
          <label htmlFor="t-location" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.location}
          </label>
          <input
            id="t-location"
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Sri Lanka / UK / UAE"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="t-schedule" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.schedule}
          </label>
          <input
            id="t-schedule"
            type="text"
            value={form.schedule}
            onChange={(e) => setForm({ ...form, schedule: e.target.value })}
            placeholder="Weekdays / Weekends"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="t-details" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
          {ui.booking.fields.details} *
        </label>
        <textarea
          id="t-details"
          rows={4}
          required
          minLength={10}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="Share grade/year, specific topics or difficulties, syllabus, and learning goals..."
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
              {ui.booking.successTitle}
              {status.referenceId ? ` · Ref: ${status.referenceId}` : ""}
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed">{status.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-[#050814] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        {status.type === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{ui.booking.submitting}</span>
          </>
        ) : (
          <>
            <GraduationCap className="h-4 w-4" />
            <span>{ui.booking.submitTeaching}</span>
            <Send className="h-3.5 w-3.5" />
          </>
        )}
      </button>
    </form>
  );
}

export function FreelanceRequestForm() {
  const { ui, tr } = useLocale();
  const [status, setStatus] = useState<FormResponseState>({ type: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: FREELANCE_SERVICE_OPTIONS[0].id,
    deadline: "",
    budget: "",
    details: "",
    academicEthicsAccepted: true,
    website: "", // Honeypot
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting", message: "" });

    try {
      const res = await fetch("/api/inquiries/freelance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.error || "Unable to submit your service request right now.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message,
        referenceId: data.referenceId,
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        serviceType: FREELANCE_SERVICE_OPTIONS[0].id,
        deadline: "",
        budget: "",
        details: "",
        academicEthicsAccepted: true,
        website: "",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending request. Please try again or email directly.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p>{ui.booking.notAutoConfirmed}</p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="freelance-website">Website</label>
        <input
          id="freelance-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.name} *
          </label>
          <input
            id="f-name"
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name or organization"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="f-email" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.email} *
          </label>
          <input
            id="f-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.phone} *
          </label>
          <input
            id="f-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+94 7X XXX XXXX"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="f-service" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.serviceType} *
          </label>
          <select
            id="f-service"
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            className={INPUT_CLASS}
          >
            {FREELANCE_SERVICE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-slate-900 text-slate-100">
                {tr(opt.label)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-deadline" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.deadline}
          </label>
          <input
            id="f-deadline"
            type="text"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            placeholder="e.g. Within 2 weeks / Flexible"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="f-budget" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
            {ui.booking.fields.budget}
          </label>
          <input
            id="f-budget"
            type="text"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            placeholder="Optional scope or budget note"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="f-details" className="mb-1.5 block text-xs font-semibold text-[var(--text-heading)]">
          {ui.booking.fields.projectDetails} *
        </label>
        <textarea
          id="f-details"
          rows={4}
          required
          minLength={10}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="Describe your website, AI workflow, design, document formatting, or digital service requirements..."
          className={INPUT_CLASS}
        />
      </div>

      {/* Ethical Academic Support Checkbox */}
      <label className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 text-xs text-[var(--text-body)]">
        <input
          type="checkbox"
          required
          checked={form.academicEthicsAccepted}
          onChange={(e) => setForm({ ...form, academicEthicsAccepted: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-slate-600 accent-[#10B981]"
        />
        <span className="flex items-start gap-2 leading-relaxed">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
          <span>{ui.booking.academicIntegrityCheck}</span>
        </span>
      </label>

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
              {ui.booking.successTitle}
              {status.referenceId ? ` · Ref: ${status.referenceId}` : ""}
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed">{status.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-6 py-3.5 text-sm font-semibold text-[#050814] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        {status.type === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{ui.booking.submitting}</span>
          </>
        ) : (
          <>
            <Briefcase className="h-4 w-4" />
            <span>{ui.booking.submitFreelance}</span>
            <Send className="h-3.5 w-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
