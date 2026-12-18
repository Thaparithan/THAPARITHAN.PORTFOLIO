"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  CalendarCheck,
  ChevronDown,
  Download,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Sun,
  X,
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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
          "fixed top-0 right-0 left-0 z-50 transition-colors duration-200",
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] md:bg-[var(--bg-primary)]/95 md:backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Identity */}
          <Link
            href="/#home"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none"
            aria-label="Thangavel Thaparithan — Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 transition-colors group-hover:border-[var(--border-glow)]">
              <ZynorLogo variant="mark" priority className="h-5 w-5" />
            </span>
            <div className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                T. Thaparithan
              </span>
              <span className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                Zynor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (>= 1024px) */}
          <nav
            aria-label={locale === "ta" ? "முதன்மை வழிசெலுத்தல்" : "Primary Navigation"}
            className="hidden items-center gap-1 lg:flex"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)]"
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
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)]"
              >
                {ui.nav.more}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform", exploreOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence>
                {exploreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.14 }}
                    className="glass-panel-strong absolute top-full right-0 mt-2 w-52 rounded-xl p-1.5"
                  >
                    {secondaryLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setExploreOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)]"
                        >
                          <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Utility Controls */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Language Switcher EN | தமிழ் */}
            <div
              role="group"
              aria-label={ui.nav.switchLang}
              className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={cn(
                  "rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors",
                  locale === "en"
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("ta")}
                aria-pressed={locale === "ta"}
                className={cn(
                  "rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
                  locale === "ta"
                    ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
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
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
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
              className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)] sm:flex"
            >
              <GitHubBrandIcon className="h-4 w-4" />
            </a>

            {/* Download CV Button (Solid High-Contrast) */}
            <a
              href={PROFILE.cvPath}
              download="Thangavel-Thaparithan-CV.pdf"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white md:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.nav.downloadCv}</span>
            </a>

            {/* Mobile Menu Trigger (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? ui.nav.close : ui.nav.menu}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)] lg:hidden"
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
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label={locale === "ta" ? "கைபேசி வழிசெலுத்தல்" : "Mobile Navigation"}
              className="absolute top-0 right-0 flex h-full w-full max-w-xs flex-col justify-between overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 pt-22"
            >
              <div className="space-y-6">
                <div>
                  <p className="mb-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {locale === "ta" ? "வழிசெலுத்தல்" : "Navigation"}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {primaryLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {ui.nav.more}
                  </p>
                  <div className="space-y-1.5">
                    {secondaryLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
                        >
                          <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                          <span>{item.label}</span>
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
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                >
                  <Download className="h-4 w-4" />
                  <span>{ui.nav.downloadCv}</span>
                </a>
                <div className="flex items-center justify-center gap-2">
                  {[
                    {
                      href: PROFILE.socials.github,
                      label: "GitHub",
                      icon: <GitHubBrandIcon className="h-4 w-4" />,
                    },
                    {
                      href: PROFILE.socials.instagram,
                      label: "Instagram",
                      icon: <InstagramIcon className="h-4 w-4" />,
                    },
                    {
                      href: PROFILE.socials.x,
                      label: "X",
                      icon: <XSocialIcon className="h-4 w-4" />,
                    },
                    {
                      href: PROFILE.socials.facebook,
                      label: "Facebook",
                      icon: <FacebookIcon className="h-4 w-4" />,
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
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
