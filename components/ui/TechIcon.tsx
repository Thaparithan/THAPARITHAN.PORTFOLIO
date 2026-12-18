"use client";

import React from "react";

const VALID_ICON_KEYS = new Set([
  "problemsolving",
  "kotlin",
  "typescript",
  "javascript",
  "python",
  "java",
  "react",
  "nextjs",
  "nodejs",
  "php",
  "tailwind",
  "sql",
  "html5",
  "css3",
  "csharp",
  "android",
  "compose",
  "camerax",
  "room",
  "web",
  "gemini",
  "supabase",
  "firebase",
  "fastapi",
  "electron",
  "ffmpeg",
  "vitest",
  "testing",
  "postgresql",
  "mysql",
  "mssql",
  "spss",
  "cleaning",
  "eda",
  "powerbi",
  "jupyter",
  "excel",
  "figma",
  "git",
  "github",
  "docker",
  "androidstudio",
  "vscode",
  "msoffice",
  "cisco",
  "windows",
  "lanwan",
  "wifi",
  "tcpip",
  "ip",
  "router",
  "hardware",
]);

export function TechIcon({ iconKey }: { iconKey: string }) {
  const safeKey = VALID_ICON_KEYS.has(iconKey) ? iconKey : "web";

  if (safeKey === "github" || safeKey === "nextjs") {
    const darkSrc = safeKey === "github" ? "/icons/github.svg" : "/icons/nextjs-white.svg";
    const lightSrc = safeKey === "github" ? "/icons/github-dark.svg" : "/icons/nextjs.svg";
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={darkSrc}
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          loading="lazy"
          className="hidden h-5 w-5 object-contain dark:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lightSrc}
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          loading="lazy"
          className="block h-5 w-5 object-contain dark:hidden"
        />
      </span>
    );
  }

  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/icons/${safeKey}.svg`}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        loading="lazy"
        className="h-5 w-5 object-contain"
      />
    </span>
  );
}
