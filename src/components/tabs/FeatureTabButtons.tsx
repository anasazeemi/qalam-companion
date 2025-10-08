"use client";

import React from "react";
import type { FeatureTab, FeatureTabButtonsProps } from "@/types/qalam";


// If you want to centralize the tabs here instead of page.tsx, uncomment below:
export const featureTabs: FeatureTab[] = [
  {
    id: "overview",
    label: "Overview",
    blurb:
      "See the mission pillars and workload snapshot before diving into the dedicated planners.",
  },
  {
    id: "curriculum",
    label: "Curriculum Intelligence",
    blurb:
      "Map prep blocks, cadences, and milestones from Years 3 through 5 so nothing sneaks up on you mid-term.",
  },
  {
    id: "navigator",
    label: "Text & Scholar Navigator",
    blurb:
      "Explore scholars, journeys, and works with maps, timelines, and the full text catalog in one view.",
  },
  // {
  //   id: "assessments",
  //   label: "Assessment & Practice",
  //   blurb:
  //     "Auto-track exams, drill decks, and competency loops so you always know which skill needs reps next.",
  // },
  // {
  //   id: "leadership",
  //   label: "Community & Leadership",
  //   blurb:
  //     "Give the TAZK sequence a home to log leadership hours, speaking reps, and event operations artifacts.",
  // },
  // {
  //   id: "pathways",
  //   label: "Pathways & Advising",
  //   blurb:
  //     "Surface readiness indicators for hadith specialization, ifta mentorship, and community leadership residencies.",
  // },
  {
    id: "directory",
    label: "Scholar Directory",
    blurb:
      "Review instructor bios, specialties, curricular touchpoints, and the complete course text catalog.",
  },
];


interface Props extends FeatureTabButtonsProps {
  featureTabs: FeatureTab[];
}

/**
 * FeatureTabButtons — Renders a tablist UI for switching between feature sections.
 *
 * Props:
 * - activeTab: string (current selected tab id)
 * - onSelect: function (handler when a tab is clicked)
 * - featureTabs: array of { id, label, blurb }
 * - variant: "top" | "section" (controls appearance)
 * - ariaLabel, idSuffix, className: optional for accessibility and styling
 */
export default function FeatureTabButtons({
  activeTab,
  onSelect,
  featureTabs,
  variant = "section",
  ariaLabel = "Feature navigation",
  idSuffix = "",
  className = "",
}: Props) {
  const containerBase =
    variant === "top"
      ? "flex flex-wrap items-center gap-2 rounded-full border border-slate-800/60 bg-slate-950/80 px-4 py-2"
      : "flex flex-wrap gap-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-3";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`${containerBase}${className ? ` ${className}` : ""}`}
    >
      {featureTabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const baseClasses =
          "rounded-2xl px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";
        const activeClasses =
          variant === "top"
            ? "border border-emerald-400/40 bg-emerald-400/20 text-emerald-100 shadow-inner shadow-emerald-500/20"
            : "border border-emerald-400/40 bg-emerald-400/15 text-emerald-200";
        const inactiveClasses =
          variant === "top"
            ? "border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-100"
            : "border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200";

        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}${idSuffix}`}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            className={`${baseClasses} ${
              isActive ? activeClasses : inactiveClasses
            }`}
            onClick={() => onSelect(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
