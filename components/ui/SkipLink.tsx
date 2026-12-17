"use client";

import React from "react";
import { useLocale } from "@/hooks/useLocale";

export function SkipLink() {
  const { locale } = useLocale();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-zinc-950 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-white dark:focus:bg-zinc-100 dark:focus:text-zinc-950"
    >
      {locale === "ta" ? "முதன்மை உள்ளடக்கத்திற்குச் செல்க" : "Skip to main content"}
    </a>
  );
}
