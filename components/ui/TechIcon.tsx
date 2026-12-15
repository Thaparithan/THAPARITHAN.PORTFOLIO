"use client";

import React from "react";

const ICON_ACCENT_STYLES: Record<string, string> = {
  kotlin: "border-violet-500/30 bg-violet-500/[0.08]",
  typescript: "border-sky-500/30 bg-sky-500/[0.08]",
  javascript: "border-amber-400/30 bg-amber-400/[0.08]",
  python: "border-sky-500/30 bg-sky-500/[0.08]",
  java: "border-orange-500/30 bg-orange-500/[0.08]",
  react: "border-cyan-400/30 bg-cyan-500/[0.08]",
  nextjs: "border-slate-400/30 bg-slate-500/[0.08]",
  nodejs: "border-emerald-500/30 bg-emerald-500/[0.08]",
  php: "border-indigo-400/30 bg-indigo-500/[0.08]",
  tailwind: "border-sky-400/30 bg-sky-500/[0.08]",
  sql: "border-cyan-500/30 bg-cyan-500/[0.08]",
  html5: "border-orange-500/30 bg-orange-500/[0.08]",
  css3: "border-blue-500/30 bg-blue-500/[0.08]",
  csharp: "border-purple-500/30 bg-purple-500/[0.08]",
  android: "border-emerald-500/30 bg-emerald-500/[0.08]",
  compose: "border-sky-400/30 bg-sky-400/[0.08]",
  camerax: "border-emerald-500/30 bg-emerald-500/[0.08]",
  room: "border-sky-500/30 bg-sky-500/[0.08]",
  web: "border-cyan-500/30 bg-cyan-500/[0.08]",
  gemini: "border-indigo-400/30 bg-indigo-500/[0.08]",
  supabase: "border-emerald-500/30 bg-emerald-500/[0.08]",
  firebase: "border-amber-500/30 bg-amber-500/[0.08]",
  fastapi: "border-teal-500/30 bg-teal-500/[0.08]",
  electron: "border-cyan-400/30 bg-cyan-500/[0.08]",
  ffmpeg: "border-emerald-500/30 bg-emerald-500/[0.08]",
  vitest: "border-lime-400/30 bg-lime-500/[0.08]",
  testing: "border-rose-500/30 bg-rose-500/[0.08]",
  postgresql: "border-sky-500/30 bg-sky-500/[0.08]",
  mysql: "border-sky-500/30 bg-sky-500/[0.08]",
  mssql: "border-red-500/30 bg-red-500/[0.08]",
  spss: "border-blue-500/30 bg-blue-500/[0.08]",
  cleaning: "border-emerald-500/30 bg-emerald-500/[0.08]",
  eda: "border-cyan-500/30 bg-cyan-500/[0.08]",
  powerbi: "border-amber-400/30 bg-amber-400/[0.08]",
  jupyter: "border-orange-500/30 bg-orange-500/[0.08]",
  excel: "border-emerald-500/30 bg-emerald-500/[0.08]",
  figma: "border-pink-500/30 bg-pink-500/[0.08]",
  git: "border-orange-500/30 bg-orange-500/[0.08]",
  github: "border-slate-400/30 bg-slate-500/[0.08]",
  docker: "border-sky-500/30 bg-sky-500/[0.08]",
  androidstudio: "border-emerald-500/30 bg-emerald-500/[0.08]",
  vscode: "border-sky-500/30 bg-sky-500/[0.08]",
  msoffice: "border-orange-500/30 bg-orange-500/[0.08]",
  cisco: "border-sky-500/30 bg-sky-500/[0.08]",
  windows: "border-sky-500/30 bg-sky-500/[0.08]",
  lanwan: "border-violet-500/30 bg-violet-500/[0.08]",
  wifi: "border-cyan-500/30 bg-cyan-500/[0.08]",
  tcpip: "border-violet-500/30 bg-violet-500/[0.08]",
  ip: "border-cyan-500/30 bg-cyan-500/[0.08]",
  router: "border-violet-500/30 bg-violet-500/[0.08]",
  hardware: "border-emerald-500/30 bg-emerald-500/[0.08]",
};

const VALID_ICON_KEYS = new Set(Object.keys(ICON_ACCENT_STYLES));

export function TechIcon({ iconKey }: { iconKey: string }) {
  const safeKey = VALID_ICON_KEYS.has(iconKey) ? iconKey : "web";
  const accentStyle = ICON_ACCENT_STYLES[safeKey] || "border-cyan-500/30 bg-cyan-500/[0.08]";

  if (safeKey === "github" || safeKey === "nextjs") {
    const darkSrc = safeKey === "github" ? "/icons/github.svg" : "/icons/nextjs-white.svg";
    const lightSrc = safeKey === "github" ? "/icons/github-dark.svg" : "/icons/nextjs.svg";
    return (
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accentStyle}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={darkSrc}
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          loading="lazy"
          className="hidden h-6 w-6 object-contain dark:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={lightSrc}
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          loading="lazy"
          className="block h-6 w-6 object-contain dark:hidden"
        />
      </span>
    );
  }

  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accentStyle}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/icons/${safeKey}.svg`}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        loading="lazy"
        className="h-6 w-6 object-contain"
      />
    </span>
  );
}
