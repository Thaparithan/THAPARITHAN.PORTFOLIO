"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getUi } from "@/data/i18n";
import type { Locale, LocalizedText } from "@/types/portfolio";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  ui: ReturnType<typeof getUi>;
  tr: (text: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = "tt-portfolio-locale";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ta" || saved === "en") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "en";
      }
    } catch {
      document.documentElement.lang = "en";
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private contexts
    }
    document.documentElement.lang = next;
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "ta" : "en");
  };

  const ui = getUi(locale);
  const tr = (text: LocalizedText) => (locale === "ta" ? text.ta : text.en);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale, ui, tr }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
