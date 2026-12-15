"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Download,
  Layers,
  Menu,
  Moon,
  Sun,
  X,
  ChevronDown,
  BookOpen,
  CalendarCheck,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { ZynorLogo } from "@/components/ui/ZynorLogo";
import {
  FacebookIcon,
  GitHubBrandIcon,
  InstagramIcon,
  XSocialIcon,
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { locale, setLocale, ui } = useLocale();
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setExploreOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const primaryLinks = [
    { href: "/#home", label: ui.nav.home },
    { href: "/#about", label: ui.nav.about },
    { href: "/#projects", label: ui.nav.projects },
    { href: "/#skills", label: ui.nav.skills },
    { href: "/#journey", label: ui.nav.journey },
    { href: "/#contact", label: ui.nav.contact },
  ];

  const secondaryLinks = [
    { href: "/#experience", label: ui.nav.experience, icon: Layers },
    { href: "/#education", label: ui.nav.education, icon: Award },
    { href: "/#teaching", label: ui.nav.teaching, icon: GraduationCap },
    { href: "/#services", label: ui.nav.services, icon: Briefcase },
    { href: "/#booking", label: ui.nav.booking, icon: CalendarCheck },
    { href: "/blog", label: ui.nav.blog, icon: BookOpen },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          scrolled ? "px-3 pt-3 sm:px-6" : "pt-4"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-3 transition-all duration-300",
            scrolled
              ? "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 px-4 py-2.5 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
              : "px-4 py-1 sm:px-6 lg:px-8"
          )}
        >
          {/* ZYNOR Brand Logo */}
          <Link
            href="/#home"
            className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none"
            aria-label="Thangavel Thaparithan — Zynor Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/35 bg-gradient-to-br from-cyan-500/15 via-violet-500/15 to-emerald-500/10 p-1.5 transition group-hover:border-cyan-400/75 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.22)]">
              <ZynorLogo variant="mark" priority className="h-6 w-6" />
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="font-display text-sm font-bold tracking-wide text-[var(--text-heading)]">
                T. THAPARITHAN
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.26em] text-[#0095B3] dark:text-[#00E5FF]">
                ZYNOR
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pill */}
          <nav
            aria-label={locale === "ta" ? "முதன்மை வழிசெலுத்தல்" : "Primary Navigation"}
            className="hidden items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 backdrop-blur-xl lg:flex"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-body)] transition hover:bg-cyan-500/10 hover:text-[var(--text-heading)]"
              >
                {link.label}
              </Link>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-expanded={exploreOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-[#0095B3] transition hover:bg-cyan-500/10 dark:text-[#00E5FF]"
              >
                {ui.nav.more}
                <ChevronDown className={cn("h-3.5 w-3.5 transition", exploreOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {exploreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="glass-panel-strong absolute top-full right-0 mt-2 w-56 rounded-2xl p-2"
                  >
                    {secondaryLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setExploreOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--text-body)] transition hover:bg-cyan-500/10 hover:text-[var(--text-heading)]"
                        >
                          <Icon className="h-4 w-4 text-[#0095B3] dark:text-[#00E5FF]" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Language Switcher EN | தமிழ் */}
            <div
              role="group"
              aria-label={ui.nav.switchLang}
              className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={cn(
                  "rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition",
                  locale === "en"
                    ? "bg-[#00E5FF] text-[#050814]"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("ta")}
                aria-pressed={locale === "ta"}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold transition",
                  locale === "ta"
                    ? "bg-[#00E5FF] text-[#050814]"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                தமிழ்
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={ui.nav.toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            {/* GitHub Icon */}
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.nav.github}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF] sm:flex"
            >
              <GitHubBrandIcon className="h-4 w-4" />
            </a>

            {/* Download CV Button */}
            <a
              href={PROFILE.cvPath}
              download="Thangavel-Thaparithan-CV.pdf"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-3.5 py-2 text-xs font-semibold text-[#050814] shadow-[0_0_24px_rgba(0,229,255,0.28)] transition hover:brightness-110 md:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.nav.downloadCv}</span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? ui.nav.close : ui.nav.menu}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition hover:border-cyan-400/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              aria-label={locale === "ta" ? "கைபேசி வழிசெலுத்தல்" : "Mobile Navigation"}
              className="glass-panel-strong absolute top-0 right-0 flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto p-6 pt-24"
            >
              <div className="space-y-6">
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {locale === "ta" ? "வழிசெலுத்தல்" : "Navigation"}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {primaryLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-heading)] transition hover:border-cyan-400/40"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {ui.nav.more}
                  </p>
                  <div className="space-y-2">
                    {secondaryLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-heading)] transition hover:border-cyan-400/40"
                        >
                          <Icon className="h-4 w-4 text-[#00E5FF]" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href={PROFILE.cvPath}
                  download="Thangavel-Thaparithan-CV.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-4 py-3 text-sm font-semibold text-[#050814]"
                >
                  <Download className="h-4 w-4" />
                  {ui.nav.downloadCv}
                </a>
                <div className="flex items-center justify-center gap-2">
                  {[
                    { href: PROFILE.socials.github, label: "GitHub", icon: <GitHubBrandIcon className="h-4 w-4" /> },
                    { href: PROFILE.socials.instagram, label: "Instagram", icon: <InstagramIcon className="h-4 w-4" /> },
                    { href: PROFILE.socials.x, label: "X", icon: <XSocialIcon className="h-4 w-4" /> },
                    { href: PROFILE.socials.facebook, label: "Facebook", icon: <FacebookIcon className="h-4 w-4" /> },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
