"use client";

import React from "react";
import {
  BarChart3,
  Bug,
  Camera,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Figma,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Monitor,
  Network,
  Router,
  Smartphone,
  Sparkles,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";

const BADGE_MAP: Record<string, { abbr: string; bg: string; fg: string }> = {
  kotlin: { abbr: "Kt", bg: "bg-violet-500/15 border-violet-400/35", fg: "text-violet-300" },
  typescript: { abbr: "TS", bg: "bg-sky-500/15 border-sky-400/35", fg: "text-sky-300" },
  javascript: { abbr: "JS", bg: "bg-amber-500/15 border-amber-400/35", fg: "text-amber-300" },
  python: { abbr: "Py", bg: "bg-emerald-500/15 border-emerald-400/35", fg: "text-emerald-300" },
  java: { abbr: "Jv", bg: "bg-orange-500/15 border-orange-400/35", fg: "text-orange-300" },
  sql: { abbr: "SQL", bg: "bg-cyan-500/15 border-cyan-400/35", fg: "text-cyan-300" },
  html5: { abbr: "H5", bg: "bg-rose-500/15 border-rose-400/35", fg: "text-rose-300" },
  css3: { abbr: "C3", bg: "bg-blue-500/15 border-blue-400/35", fg: "text-blue-300" },
  csharp: { abbr: "C#", bg: "bg-purple-500/15 border-purple-400/35", fg: "text-purple-300" },
  mysql: { abbr: "My", bg: "bg-cyan-500/15 border-cyan-400/35", fg: "text-cyan-300" },
  mssql: { abbr: "MS", bg: "bg-indigo-500/15 border-indigo-400/35", fg: "text-indigo-300" },
  powerbi: { abbr: "BI", bg: "bg-yellow-500/15 border-yellow-400/35", fg: "text-yellow-300" },
  jupyter: { abbr: "Jp", bg: "bg-orange-500/15 border-orange-400/35", fg: "text-orange-300" },
  vscode: { abbr: "VS", bg: "bg-sky-500/15 border-sky-400/35", fg: "text-sky-300" },
};

export function TechIcon({ iconKey }: { iconKey: string }) {
  const badge = BADGE_MAP[iconKey];
  if (badge) {
    return (
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${badge.bg} ${badge.fg}`}
      >
        {badge.abbr}
      </span>
    );
  }

  const iconClass = "h-4 w-4";
  const renderIcon = () => {
    switch (iconKey) {
      case "android":
      case "androidstudio":
        return <Smartphone className={iconClass} />;
      case "compose":
        return <Layers className={iconClass} />;
      case "camerax":
        return <Camera className={iconClass} />;
      case "web":
        return <Globe className={iconClass} />;
      case "gemini":
        return <Sparkles className={iconClass} />;
      case "testing":
        return <Bug className={iconClass} />;
      case "cleaning":
        return <Database className={iconClass} />;
      case "eda":
        return <BarChart3 className={iconClass} />;
      case "excel":
      case "msoffice":
        return <FileSpreadsheet className={iconClass} />;
      case "figma":
        return <Figma className={iconClass} />;
      case "git":
        return <GitBranch className={iconClass} />;
      case "github":
        return <Github className={iconClass} />;
      case "windows":
        return <Monitor className={iconClass} />;
      case "lanwan":
      case "tcpip":
        return <Network className={iconClass} />;
      case "wifi":
        return <Wifi className={iconClass} />;
      case "ip":
        return <Terminal className={iconClass} />;
      case "router":
        return <Router className={iconClass} />;
      case "hardware":
        return <Wrench className={iconClass} />;
      default:
        return iconKey.includes("cpu") ? (
          <Cpu className={iconClass} />
        ) : iconKey.includes("disk") ? (
          <HardDrive className={iconClass} />
        ) : (
          <Code2 className={iconClass} />
        );
    }
  };

  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]">
      {renderIcon()}
    </span>
  );
}
