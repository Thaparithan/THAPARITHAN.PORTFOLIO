"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import type { LocalizedText } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface GlobalTrajectoryArcProps {
  caption: string;
}

type MilestoneKey = "batticaloa" | "dubai" | "global";

const MILESTONES: {
  id: MilestoneKey;
  cx: number;
  cy: number;
  label: LocalizedText;
  shortLabel: LocalizedText;
  labelY: number;
  isPrimary?: boolean;
}[] = [
  {
    id: "batticaloa",
    cx: 135,
    cy: 100,
    label: { en: "Batticaloa, Sri Lanka", ta: "மட்டக்களப்பு, இலங்கை" },
    shortLabel: { en: "Batticaloa, LK", ta: "மட்டக்களப்பு" },
    labelY: 130,
  },
  {
    id: "dubai",
    cx: 495,
    cy: 68,
    label: {
      en: "Dubai, UAE — Master's & ZYNOR TECH",
      ta: "துபாய், UAE — முதுகலை & ZYNOR TECH",
    },
    shortLabel: { en: "Dubai (MSc / HQ)", ta: "துபாய் (MSc / HQ)" },
    labelY: 102,
    isPrimary: true,
  },
  {
    id: "global",
    cx: 835,
    cy: 62,
    label: { en: "Global Engineering Reach", ta: "உலகளாவிய பொறியியல் இலக்கு" },
    shortLabel: { en: "Global Reach", ta: "உலகளாவிய இலக்கு" },
    labelY: 96,
  },
];

const ARC_1_PATH = "M 135 100 Q 315 20 495 68";
const ARC_2_PATH = "M 495 68 Q 670 18 835 62";

export function GlobalTrajectoryArc({ caption }: GlobalTrajectoryArcProps) {
  const { tr } = useLocale();
  const [hoveredNode, setHoveredNode] = useState<MilestoneKey | null>(null);
  const [focusedNode, setFocusedNode] = useState<MilestoneKey | null>(null);

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-4 sm:p-5">
      <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
        <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
        <span className="min-w-0 break-words">{caption}</span>
      </div>

      <svg
        viewBox="0 0 960 144"
        role="img"
        aria-label="Planned geographic trajectory from Batticaloa, Sri Lanka to Dubai, UAE and global engineering reach"
        className="h-24 w-full overflow-hidden sm:h-32"
      >
        {/* Subtle horizontal reference hairline */}
        <line
          x1="24"
          y1="104"
          x2="936"
          y2="104"
          stroke="var(--border-subtle)"
          strokeDasharray="4 6"
        />

        {/* Subtle flowing dashed trajectory arcs */}
        <path
          d={ARC_1_PATH}
          fill="none"
          stroke="var(--border-glow)"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          strokeLinecap="round"
          className="trajectory-dash-flow"
        />
        <path
          d={ARC_2_PATH}
          fill="none"
          stroke="var(--border-glow)"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          strokeLinecap="round"
          className="trajectory-dash-flow"
        />

        {/* Restrained single-accent traveling dot along Leg 1 & Leg 2 */}
        <g aria-hidden="true">
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="0.2 220"
            className="trajectory-leg1-dot"
          />
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="0.2 220"
            className="trajectory-leg2-dot"
          />
        </g>

        {/* Clean monochrome / single-accent milestone nodes */}
        {MILESTONES.map((node) => {
          const isActive = hoveredNode === node.id || focusedNode === node.id;
          const isFocused = focusedNode === node.id;
          const nodeLabel = tr(node.label);

          return (
            <g
              key={node.id}
              tabIndex={0}
              role="group"
              aria-label={nodeLabel}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onFocus={() => setFocusedNode(node.id)}
              onBlur={() => setFocusedNode(null)}
              className="cursor-pointer outline-none"
            >
              <g transform={`translate(${node.cx}, ${node.cy})`}>
                {isFocused && (
                  <circle
                    cx={0}
                    cy={0}
                    r={14}
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx={0}
                  cy={0}
                  r={isActive ? 10 : 8}
                  fill="var(--bg-surface)"
                  stroke={isActive || node.isPrimary ? "var(--accent-primary)" : "var(--border-glow)"}
                  strokeWidth="1.5"
                  style={{ transition: "all 200ms ease" }}
                />
                <circle
                  cx={0}
                  cy={0}
                  r={node.isPrimary ? 4 : 3.2}
                  fill={isActive || node.isPrimary ? "var(--accent-primary)" : "var(--text-heading)"}
                />
                <circle cx={0} cy={0} r={28} fill="transparent" />
              </g>

              <text
                x={node.cx}
                y={node.labelY}
                textAnchor="middle"
                fill={isActive ? "var(--text-heading)" : "var(--text-body)"}
                fontSize="12"
                fontWeight={node.isPrimary || isActive ? "600" : "500"}
                className="hidden sm:block"
              >
                {nodeLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Readable mobile milestone legend (< 640px) */}
      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-3 sm:hidden">
        {MILESTONES.map((node) => {
          const isActive = hoveredNode === node.id || focusedNode === node.id;
          return (
            <button
              key={`mob-${node.id}`}
              type="button"
              onClick={() => setHoveredNode((prev) => (prev === node.id ? null : node.id))}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg border px-2 py-2 text-center transition-colors",
                isActive
                  ? "border-[var(--accent-primary)] bg-[var(--bg-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/50"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  node.isPrimary || isActive
                    ? "bg-[var(--accent-primary)]"
                    : "bg-[var(--text-muted)]"
                )}
              />
              <span className="text-[11px] font-medium leading-tight text-[var(--text-heading)]">
                {tr(node.shortLabel)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
