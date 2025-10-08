"use client";

import React from "react";

type MissionPillar = {
  title: string;
  detail: string;
};

type HeroMetric = {
  label: string;
  value: string;
};

interface OverviewTabProps {
  heroMetrics: HeroMetric[];
  missionPillars: MissionPillar[];
}

/**
 * OverviewTab — Displays the main dashboard overview with mission alignment and summary metrics.
 *
 * Props:
 * - heroMetrics: array of { label, value } showing key statistics
 * - missionPillars: array of { title, detail } representing educational pillars
 */
export default function OverviewTab({
  heroMetrics,
  missionPillars,
}: OverviewTabProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-900 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex-1 space-y-8">
            <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">
              Qalam Companion
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
              One workspace for the last three years of the ʿĀlimiyyah program.
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Keep Sharḥ al-Wiqāyah prep, Mirqāt commentary notes, tafsīr exams,
              tajwīd isnād logs, and community leadership deliverables in sync.
            </p>

            {/* Stats / Metrics */}
            <div className="grid gap-4 sm:grid-cols-2">
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-5 shadow-md shadow-emerald-950/40"
                >
                  <p className="text-3xl font-semibold text-emerald-200">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-emerald-100/80">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Pillars */}
          <aside className="flex max-w-lg flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Mission alignment
            </h2>
            <ul className="space-y-5 text-sm text-slate-300">
              {missionPillars.map((pillar) => (
                <li
                  key={pillar.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <p className="text-sm font-semibold text-slate-100">
                    {pillar.title}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{pillar.detail}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Navigation Help Section */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
          <h2 className="text-lg font-semibold text-slate-100">How to navigate</h2>
          <p className="mt-3 text-sm text-slate-400">
            Use the tabs above to jump between the curriculum planner,
            navigator, assessment tracker, community tooling, advising pathways,
            and scholar directory.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Each tab keeps a single responsibility in focus so the companion
            never collapses into one long scroll.
          </p>
        </div>
      </section>
    </>
  );
}
