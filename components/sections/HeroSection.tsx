"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Download, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { HeroCoreWrapper } from "@/components/3d/HeroCoreWrapper";

export function HeroSection() {
  const { ui, tr } = useLocale();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-2rem)] flex-col justify-center overflow-x-clip pt-20 pb-10 sm:pt-28 sm:pb-14 lg:pt-30"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Value Proposition Column */}
          <div className="z-10 min-w-0 lg:col-span-7">
            {/* Availability & Portrait Row */}
            <div className="mb-5 flex flex-wrap items-center gap-2 sm:mb-6 sm:gap-3">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span className="truncate font-mono text-xs text-[var(--text-body)]">
                  {ui.hero.openStatus}
                </span>
              </div>

              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1 pr-3 pl-1">
                <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)]">
                  <Image
                    src={PROFILE.profileImage}
                    alt={PROFILE.fullName}
                    fill
                    sizes="24px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <span className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {tr(PROFILE.location)}
                </span>
              </div>
            </div>

            {/* Name & Value Proposition */}
            <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
              {tr(PROFILE.headline)}
            </p>
            <h1 className="mt-2.5 font-sans text-4xl font-semibold tracking-[-0.035em] text-[var(--text-heading)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Thangavel Thaparithan
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-lg font-medium leading-snug tracking-[-0.015em] text-[var(--text-heading)] sm:text-xl">
              {tr(PROFILE.heroTagline)}
            </p>

            {/* Subtle Rotating Role */}
            <div className="mt-3.5 flex h-7 items-center gap-2">
              <span className="font-mono text-xs text-[var(--text-muted)]">—</span>
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="block font-mono text-xs font-medium text-[var(--text-muted)] sm:text-sm"
                  >
                    {tr(PROFILE.roles[roleIndex])}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Focused Two-Sentence Engineering Intro */}
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
              {tr(PROFILE.introduction)}
            </p>

            {/* Primary & Secondary CTAs (Symmetric 1+2 grid on mobile, inline row on sm+) */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/#projects"
                className="group col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white sm:w-auto"
              >
                <span>{ui.hero.exploreProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-2.5 py-2.5 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)] sm:gap-2 sm:px-5 sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                <span className="truncate">{ui.hero.getInTouch}</span>
              </Link>

              <a
                href={PROFILE.cvPath}
                download="Thangavel-Thaparithan-CV.pdf"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-2.5 py-2.5 text-xs font-medium text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)] sm:gap-2 sm:px-4 sm:text-sm"
              >
                <Download className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                <span className="truncate">{ui.hero.downloadCv}</span>
              </a>
            </div>
          </div>

          {/* Right Sculptural 3D Z Column */}
          <div className="relative min-w-0 lg:col-span-5">
            <HeroCoreWrapper />
          </div>
        </div>

        {/* Verified Summary Strip (2x2 on mobile, 4-col on desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-4">
          {PROFILE.trustBar.map((item) => (
            <div
              key={item.code}
              className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-glow)] sm:px-4 sm:py-3.5"
            >
              <p className="font-mono text-[10px] font-medium text-[var(--text-muted)] sm:text-[11px]">
                {item.code}
              </p>
              <p className="mt-1 text-xs font-semibold leading-snug tracking-[-0.015em] text-[var(--text-heading)] sm:text-sm">
                {tr(item.label)}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)] sm:text-xs">
                {tr(item.sub)}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Scroll Link */}
        <div className="mt-7 flex justify-center sm:mt-10">
          <Link
            href="/#about"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
          >
            <span>{ui.hero.scrollPrompt}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
