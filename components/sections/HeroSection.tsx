"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles, ChevronDown, Compass } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { HeroCoreWrapper } from "@/components/3d/HeroCoreWrapper";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

const MARQUEE_ITEMS = [
  "Z · ZENITH",
  "Y · YIELDING",
  "N · NEXT-GEN",
  "O · OPTIMIZATION",
  "R · REVOLUTION",
  "Z-EXAM",
  "Z SCAN: PDF MAKER",
  "SCHOLAR DESK",
  "ZYNOR TECH — ENGINEERING THE FUTURE",
];

export function HeroSection() {
  const { ui, tr } = useLocale();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Studio Editorial Coordinate Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4"
        >
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium tracking-wide text-emerald-700 dark:text-emerald-300">
              {ui.hero.openStatus} · {PROFILE.personalIdentity}
            </span>
          </div>

          <div className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[var(--text-muted)] md:flex">
            <Compass className="h-3.5 w-3.5 text-[#00E5FF]" />
            <span>07°43&apos;N 81°42&apos;E · BATTICALOA → DUBAI</span>
          </div>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Identity Column */}
          <div className="z-10 lg:col-span-7">
            {/* Personal Portrait + Zynor Identity Chip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-5 inline-flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 pr-4 backdrop-blur-xl"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-cyan-400/50 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                <Image
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                  {PROFILE.personalIdentity} · {PROFILE.signature}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {tr(PROFILE.educationStatusBadge)}
                </p>
              </div>
            </motion.div>

            {/* Name & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0095B3] dark:text-[#00E5FF]">
                {tr(PROFILE.headline)}
              </p>
              <h1 className="text-gradient-hero mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] lg:leading-[1.06]">
                THANGAVEL
                <br />
                THAPARITHAN
              </h1>
              <p className="mt-4 font-display text-xl font-semibold text-[var(--text-heading)] sm:text-2xl">
                &ldquo;{tr(PROFILE.heroTagline)}&rdquo;
              </p>
            </motion.div>

            {/* Animated Professional Roles */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 flex h-10 items-center gap-2.5"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#00E5FF]" />
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="block font-mono text-sm font-semibold tracking-wide text-[#6D28D9] dark:text-[#A78BFA] sm:text-base"
                  >
                    {tr(PROFILE.roles[roleIndex])}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-body)] sm:text-base"
            >
              {tr(PROFILE.introduction)}
            </motion.p>

            {/* Availability subtext */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-3 text-xs font-medium text-[var(--text-muted)]"
            >
              {tr(PROFILE.availability)}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-[#050814] shadow-[0_0_32px_rgba(0,229,255,0.3)] transition hover:brightness-110"
              >
                <span>{ui.hero.exploreProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-heading)] backdrop-blur-md transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
              >
                <Mail className="h-4 w-4" />
                <span>{ui.hero.getInTouch}</span>
              </Link>

              <a
                href={PROFILE.cvPath}
                download="Thangavel-Thaparithan-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--text-body)] transition hover:border-violet-400/50 hover:text-[var(--text-heading)]"
              >
                <Download className="h-4 w-4" />
                <span>{ui.hero.downloadCv}</span>
              </a>
            </motion.div>
          </div>

          {/* Right 3D Interactive Core Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative lg:col-span-5"
          >
            <HeroCoreWrapper />
            {/* Floating ZYNOR Signature Badge */}
            <div className="glass-panel mx-auto mt-2 flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5">
              <ZynorLogo variant="mark" className="h-4 w-4" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                {ui.hero.interactiveHint}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Verified Professional Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROFILE.trustBar.map((item) => (
            <div
              key={item.code}
              className="glass-panel studio-card-rim rounded-2xl px-5 py-4 transition hover:-translate-y-0.5"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0095B3] dark:text-[#00E5FF]">
                {item.code}
              </p>
              <p className="mt-1.5 font-display text-sm font-bold text-[var(--text-heading)]">
                {tr(item.label)}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{tr(item.sub)}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Kinetic Studio Marquee Strip */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-3.5 backdrop-blur-md"
      >
        <div className="animate-zynor-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-8 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]"
            >
              <span className="whitespace-nowrap transition hover:text-[#00E5FF]">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/#about"
          className="inline-flex flex-col items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] transition hover:text-[#00E5FF]"
        >
          <span>{ui.hero.scrollPrompt}</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
