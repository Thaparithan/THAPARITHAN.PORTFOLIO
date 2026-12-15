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
  coreColor: string;
  glowColor: string;
  labelColor: string;
  activeLabelColor: string;
  baseRadius: number;
  haloRadius: number;
  rippleClass1: string;
  rippleClass2: string;
  labelPulseClass: string;
}[] = [
  {
    id: "batticaloa",
    cx: 135,
    cy: 106,
    label: { en: "Batticaloa, Sri Lanka", ta: "மட்டக்களப்பு, இலங்கை" },
    shortLabel: { en: "Batticaloa, LK", ta: "மட்டக்களப்பு" },
    labelY: 136,
    coreColor: "#22D3EE",
    glowColor: "rgba(34, 211, 238, 0.85)",
    labelColor: "#F8FAFC",
    activeLabelColor: "#67E8F9",
    baseRadius: 6,
    haloRadius: 15,
    rippleClass1: "horizon-ripple-batticaloa-1",
    rippleClass2: "horizon-ripple-batticaloa-2",
    labelPulseClass: "horizon-label-batticaloa",
  },
  {
    id: "dubai",
    cx: 495,
    cy: 72,
    label: {
      en: "Dubai, UAE - Master's & ZYNOR TECH HQ",
      ta: "துபாய், UAE — முதுகலை & ZYNOR TECH HQ",
    },
    shortLabel: { en: "Dubai HQ & MSc", ta: "துபாய் HQ & முதுகலை" },
    labelY: 108,
    coreColor: "#FACC15",
    glowColor: "rgba(250, 204, 21, 0.92)",
    labelColor: "#FDE68A",
    activeLabelColor: "#FEF08A",
    baseRadius: 7,
    haloRadius: 19,
    rippleClass1: "horizon-ripple-dubai-1",
    rippleClass2: "horizon-ripple-dubai-2",
    labelPulseClass: "horizon-label-dubai",
  },
  {
    id: "global",
    cx: 835,
    cy: 66,
    label: { en: "Worldwide Expansion", ta: "உலகளாவிய விரிவாக்கம்" },
    shortLabel: { en: "Global Reach", ta: "உலகளாவிய இலக்கு" },
    labelY: 102,
    coreColor: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.9)",
    labelColor: "#A7F3D0",
    activeLabelColor: "#6EE7B7",
    baseRadius: 6,
    haloRadius: 16,
    rippleClass1: "horizon-ripple-global-1",
    rippleClass2: "horizon-ripple-global-2",
    labelPulseClass: "horizon-label-global",
  },
];

const ARC_1_PATH = "M 135 106 Q 315 18 495 72";
const ARC_2_PATH = "M 495 72 Q 670 16 835 66";

export function GlobalTrajectoryArc({ caption }: GlobalTrajectoryArcProps) {
  const { locale, tr } = useLocale();
  const [hoveredNode, setHoveredNode] = useState<MilestoneKey | null>(null);
  const [focusedNode, setFocusedNode] = useState<MilestoneKey | null>(null);

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-[#070C1D]/75 p-4 backdrop-blur-md sm:p-6">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
          <Globe className="h-3.5 w-3.5 shrink-0" />
          <span>{caption}</span>
        </div>
        <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
          {locale === "ta"
            ? "துபாய் தலைமையகம் · உலகளாவிய விரிவாக்க இலக்கு"
            : "DUBAI HQ · GLOBAL EXPANSION VISION"}
        </span>
      </div>

      <svg
        viewBox="0 0 960 152"
        role="img"
        aria-label="Global vision trajectory from Batticaloa Sri Lanka to Dubai UAE and Worldwide Expansion"
        className="h-28 w-full overflow-visible sm:h-36"
      >
        <defs>
          {/* Seamless horizontal gradient across both arcs: Cyan -> Gold (Dubai HQ) -> Emerald */}
          <linearGradient
            id="horizonRouteGrad"
            gradientUnits="userSpaceOnUse"
            x1="135"
            y1="0"
            x2="835"
            y2="0"
          >
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="51.4%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          {/* Soft luminous glow for comet trail & orb */}
          <linearGradient
            id="horizonTrail1Grad"
            gradientUnits="userSpaceOnUse"
            x1="135"
            y1="0"
            x2="495"
            y2="0"
          >
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="72%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>

          <linearGradient
            id="horizonTrail2Grad"
            gradientUnits="userSpaceOnUse"
            x1="495"
            y1="0"
            x2="835"
            y2="0"
          >
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="48%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          <filter id="horizonCometGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="horizonOrbBloom" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.5" result="blur1" />
            <feGaussianBlur stdDeviation="7" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="horizonNodeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Architectural Latitude Reference Lines */}
        <line
          x1="20"
          y1="110"
          x2="940"
          y2="110"
          stroke="rgba(255,255,255,0.08)"
          strokeDasharray="4 6"
        />
        <line
          x1="20"
          y1="60"
          x2="940"
          y2="60"
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4 6"
        />

        {/* Soft Ambient Under-Glow Beneath Both Jump Arcs */}
        <path
          d={ARC_1_PATH}
          fill="none"
          stroke="url(#horizonRouteGrad)"
          strokeWidth="6"
          strokeOpacity="0.1"
          strokeLinecap="round"
        />
        <path
          d={ARC_2_PATH}
          fill="none"
          stroke="url(#horizonRouteGrad)"
          strokeWidth="6"
          strokeOpacity="0.1"
          strokeLinecap="round"
        />

        {/* 1. Animated Dashed Base Arcs (Cyan #22D3EE -> Gold #FACC15 -> Emerald #10B981) */}
        <path
          d={ARC_1_PATH}
          fill="none"
          stroke="url(#horizonRouteGrad)"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          strokeLinecap="round"
          className="horizon-dash-flow"
        />
        <path
          d={ARC_2_PATH}
          fill="none"
          stroke="url(#horizonRouteGrad)"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          strokeLinecap="round"
          className="horizon-dash-flow"
        />

        {/* 2. Live Traveling Jump Signal & Fading Luminous Trail — LEG 1 (Batticaloa -> Dubai HQ) */}
        <g aria-hidden="true">
          {/* Outer atmospheric fading wake */}
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="url(#horizonTrail1Grad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="30 220"
            filter="url(#horizonCometGlow)"
            className="horizon-leg1-wake"
          />
          {/* Mid luminous curved comet trail */}
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="#67E8F9"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="16 220"
            className="horizon-leg1-trail"
          />
          {/* Inner high-intensity white-cyan core tail */}
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="7 220"
            className="horizon-leg1-core-tail"
          />
          {/* Crisp glowing orb head (bloom + pure white center) */}
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="#22D3EE"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeDasharray="0.15 220"
            filter="url(#horizonOrbBloom)"
            className="horizon-leg1-orb-halo"
          />
          <path
            d={ARC_1_PATH}
            pathLength={100}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeDasharray="0.15 220"
            className="horizon-leg1-orb-core"
          />
        </g>

        {/* 2B. Live Traveling Jump Signal & Fading Luminous Trail — LEG 2 (Dubai HQ -> Worldwide Expansion) */}
        <g aria-hidden="true">
          {/* Outer atmospheric fading wake */}
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="url(#horizonTrail2Grad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="30 220"
            filter="url(#horizonCometGlow)"
            className="horizon-leg2-wake"
          />
          {/* Mid luminous curved comet trail */}
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="16 220"
            className="horizon-leg2-trail"
          />
          {/* Inner crisp white core tail */}
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="7 220"
            className="horizon-leg2-core-tail"
          />
          {/* Crisp glowing orb head (bloom + pure white center) */}
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="#34D399"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeDasharray="0.15 220"
            filter="url(#horizonOrbBloom)"
            className="horizon-leg2-orb-halo"
          />
          <path
            d={ARC_2_PATH}
            pathLength={100}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeDasharray="0.15 220"
            className="horizon-leg2-orb-core"
          />
        </g>

        {/* 3 & 4. Synced Milestone Sonar Shockwaves + Interactive Hover Nodes */}
        {MILESTONES.map((node) => {
          const isHovered = hoveredNode === node.id || focusedNode === node.id;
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
              {/* Node Anchor centered at (cx, cy) */}
              <g transform={`translate(${node.cx}, ${node.cy})`}>
                {/* Accessible Visible Keyboard Focus Ring */}
                {isFocused && (
                  <circle
                    cx={0}
                    cy={0}
                    r={node.haloRadius + 7}
                    fill="none"
                    stroke="#00E5FF"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                )}

                {/* Synced Primary & Secondary Sonar Shockwave Rings */}
                <circle
                  cx={0}
                  cy={0}
                  r={node.baseRadius}
                  fill="none"
                  stroke={node.coreColor}
                  strokeWidth={node.id === "dubai" ? 2.2 : 1.8}
                  className={node.rippleClass1}
                />
                <circle
                  cx={0}
                  cy={0}
                  r={node.baseRadius}
                  fill="none"
                  stroke={node.coreColor}
                  strokeWidth={1.2}
                  className={node.rippleClass2}
                />

                {/* Smooth Interactive Hover Scale Wrapper */}
                <g
                  style={{
                    transform: isHovered ? "scale(1.36)" : "scale(1)",
                    transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Soft ambient halo */}
                  <circle
                    cx={0}
                    cy={0}
                    r={node.haloRadius}
                    fill={node.coreColor}
                    fillOpacity={isHovered ? 0.32 : 0.16}
                    style={{
                      transition: "fill-opacity 280ms ease",
                    }}
                  />

                  {/* Crisp hover orbital hairline ring */}
                  <circle
                    cx={0}
                    cy={0}
                    r={node.baseRadius + 5}
                    fill="none"
                    stroke={node.coreColor}
                    strokeWidth="1.2"
                    strokeOpacity={isHovered ? 0.85 : 0.28}
                    style={{
                      transition: "stroke-opacity 280ms ease",
                    }}
                  />

                  {/* Milestone Core Dot */}
                  <circle
                    cx={0}
                    cy={0}
                    r={node.baseRadius}
                    fill={node.coreColor}
                    filter={isHovered ? "url(#horizonNodeGlow)" : undefined}
                  />

                  {/* Bright inner specular pinpoint */}
                  <circle
                    cx={0}
                    cy={0}
                    r={node.baseRadius * 0.42}
                    fill="#FFFFFF"
                    fillOpacity={isHovered ? 0.95 : 0.65}
                  />
                </g>

                {/* Generous invisible pointer hit target (zero visual interference) */}
                <circle cx={0} cy={0} r={34} fill="transparent" />
              </g>

              {/* Milestone Label with Synced Subtle Glow & Hover Highlight (Hidden on <640px where HTML legend below stays crisp) */}
              <text
                x={node.cx}
                y={node.labelY}
                textAnchor="middle"
                fill={isHovered ? node.activeLabelColor : node.labelColor}
                fontSize={node.id === "dubai" ? "13" : "12"}
                fontWeight="700"
                className={cn("hidden sm:block", isHovered ? undefined : node.labelPulseClass)}
                style={{
                  transition: "fill 240ms ease, filter 240ms ease",
                  filter: isHovered ? `drop-shadow(0 0 11px ${node.glowColor})` : undefined,
                }}
              >
                {nodeLabel}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Crisp Mobile Milestone Legend (< 640px) — replaces shrunken SVG text */}
      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 sm:hidden">
        {MILESTONES.map((node) => {
          const isActive = hoveredNode === node.id || focusedNode === node.id;
          return (
            <button
              key={`mob-${node.id}`}
              type="button"
              onClick={() =>
                setHoveredNode((prev) => (prev === node.id ? null : node.id))
              }
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg border px-2 py-2 text-center transition",
                isActive
                  ? "border-cyan-400/50 bg-white/10"
                  : "border-white/10 bg-white/[0.03]"
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: node.coreColor,
                  boxShadow: `0 0 10px ${node.glowColor}`,
                }}
              />
              <span className="text-[11px] font-semibold leading-tight text-slate-100">
                {tr(node.shortLabel)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
