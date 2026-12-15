"use client";

import React from "react";
import {
  BarChart3,
  Bug,
  Camera,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Github,
  Globe,
  Layers,
  Network,
  Router,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";

export function TechIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case "kotlin":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <defs>
              <linearGradient id="ktGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#7F52FF" />
                <stop offset="50%" stopColor="#C711E1" />
                <stop offset="100%" stopColor="#E44857" />
              </linearGradient>
            </defs>
            <polygon points="3,3 21,3 12,12 21,21 3,21" fill="url(#ktGrad)" />
          </svg>
        </span>
      );

    case "typescript":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/40 bg-[#3178C6]/20 font-mono text-xs font-extrabold text-[#38BDF8]">
          TS
        </span>
      );

    case "javascript":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-[#F7DF1E]/15 font-mono text-xs font-extrabold text-[#FACC15]">
          JS
        </span>
      );

    case "python":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M12 2C7.8 2 8 3.8 8 3.8V6h4v.8H6.5S4 6.5 4 10.7s2.2 4.1 2.2 4.1H7.5v-2.1s-.1-2.2 2.2-2.2h3.9s2.1 0 2.1-2V4.8S16 2 12 2zm-2 1.6a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3776AB" />
            <path d="M12 22c4.2 0 4-1.8 4-1.8V18h-4v-.8h5.5s2.5.3 2.5-3.9-2.2-4.1-2.2-4.1h-1.3v2.1s.1 2.2-2.2 2.2h-3.9s-2.1 0-2.1 2v3.7S8 22 12 22zm2-1.6a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#FFD43B" />
          </svg>
        </span>
      );

    case "java":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path d="M6 12h9v4a4 4 0 01-4 4h-1a4 4 0 01-4-4v-4z" stroke="#F97316" strokeWidth="1.8" />
            <path d="M15 13h2a2 2 0 010 4h-2" stroke="#F97316" strokeWidth="1.8" />
            <path d="M9 9c0-1.5 1.8-1.5 1.8-3S9 4.5 9 3" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M13 9c0-1.5 1.8-1.5 1.8-3S13 4.5 13 3" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      );

    case "html5":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.8 5.4H9.1l.2 2.2h7.3l-.6 6.2-4 1.1-4-1.1-.3-3h2.1l.1 1.5 2.1.6 2.1-.6.2-2.5H7.4l-.6-6.6h10.2l-.2 2.2z" fill="#E34F26" />
          </svg>
        </span>
      );

    case "css3":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4zm12.8 5.2l-.6 7.5-4.2 1.2-4.2-1.2-.3-3.1h2.1l.2 1.6 2.2.6 2.2-.6.2-2.5H7.7l-.2-2h7.1l.2-1.9H7.2l-.2-2h10l-.2 2.4z" fill="#264DE4" />
          </svg>
        </span>
      );

    case "csharp":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-500/15 font-mono text-xs font-extrabold text-purple-300">
          C#
        </span>
      );

    case "sql":
    case "mysql":
    case "mssql":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
          <Database className="h-5 w-5" />
        </span>
      );

    case "android":
    case "androidstudio":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M17.6 9.5l1.4-2.5a.5.5 0 00-.86-.5l-1.45 2.52A8.4 8.4 0 0012 7.8c-1.73 0-3.34.45-4.69 1.22L5.86 6.5a.5.5 0 00-.86.5l1.4 2.5C4.14 10.72 2.66 13.06 2.5 15.8h19c-.16-2.74-1.64-5.08-3.9-6.3zM8.5 13.5a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2z" fill="#3DDC84" />
          </svg>
        </span>
      );

    case "gemini":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/15 to-violet-500/15">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <defs>
              <linearGradient id="gemG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" fill="url(#gemG)" />
          </svg>
        </span>
      );

    case "figma":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-500/35 bg-pink-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <circle cx="14.5" cy="12" r="2.7" fill="#1ABCFE" />
            <path d="M9.5 14.7A2.7 2.7 0 006.8 17.4 2.7 2.7 0 009.5 20.1a2.7 2.7 0 002.7-2.7v-2.7H9.5z" fill="#0ACF83" />
            <path d="M9.5 9.3a2.7 2.7 0 000 5.4h2.7V9.3H9.5z" fill="#A259FF" />
            <path d="M9.5 3.9a2.7 2.7 0 000 5.4h2.7V3.9H9.5z" fill="#F24E1E" />
            <path d="M12.2 3.9v5.4h2.7a2.7 2.7 0 000-5.4h-2.7z" fill="#FF7262" />
          </svg>
        </span>
      );

    case "powerbi":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#F59E0B" />
            <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#FBBF24" />
            <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="#FDE047" />
          </svg>
        </span>
      );

    case "vscode":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M17.5 3L9 10.6 5.2 7.7 3.5 9v6l1.7 1.3L9 13.4 17.5 21l3-1.4V4.4l-3-1.4zm0 4.2v9.6L11.8 12l5.7-4.8z" fill="#0098FF" />
          </svg>
        </span>
      );

    case "windows":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect x="3" y="3" width="8.2" height="8.2" rx="1" fill="#38BDF8" />
            <rect x="12.8" y="3" width="8.2" height="8.2" rx="1" fill="#38BDF8" />
            <rect x="3" y="12.8" width="8.2" height="8.2" rx="1" fill="#0EA5E9" />
            <rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1" fill="#0EA5E9" />
          </svg>
        </span>
      );

    case "jupyter":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <ellipse cx="12" cy="12" rx="8" ry="3.2" fill="none" stroke="#F97316" strokeWidth="1.8" />
            <circle cx="6.5" cy="5.5" r="1.6" fill="#94A3B8" />
            <circle cx="17.5" cy="18.5" r="1.4" fill="#94A3B8" />
            <circle cx="17.5" cy="6" r="1.2" fill="#F97316" />
          </svg>
        </span>
      );

    case "excel":
    case "msoffice":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
          <FileSpreadsheet className="h-5 w-5" />
        </span>
      );

    case "compose":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
          <Layers className="h-5 w-5" />
        </span>
      );

    case "camerax":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-[#10B981]">
          <Camera className="h-5 w-5" />
        </span>
      );

    case "web":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10 text-sky-400">
          <Globe className="h-5 w-5" />
        </span>
      );

    case "testing":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-400">
          <Bug className="h-5 w-5" />
        </span>
      );

    case "cleaning":
    case "eda":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-[#10B981]">
          <BarChart3 className="h-5 w-5" />
        </span>
      );

    case "git":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10 text-orange-400">
          <GitBranch className="h-5 w-5" />
        </span>
      );

    case "github":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-400/35 bg-slate-500/10 text-[var(--text-heading)]">
          <Github className="h-5 w-5" />
        </span>
      );

    case "lanwan":
    case "tcpip":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 text-[#A78BFA]">
          <Network className="h-5 w-5" />
        </span>
      );

    case "wifi":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
          <Wifi className="h-5 w-5" />
        </span>
      );

    case "ip":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
          <Terminal className="h-5 w-5" />
        </span>
      );

    case "router":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 text-[#A78BFA]">
          <Router className="h-5 w-5" />
        </span>
      );

    case "hardware":
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-[#10B981]">
          <Wrench className="h-5 w-5" />
        </span>
      );

    default:
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[#00E5FF]">
          <Code2 className="h-5 w-5" />
        </span>
      );
  }
}
