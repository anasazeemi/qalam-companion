"use client";

import type { Assessment, PracticeDeck } from "@/types/qalam";

import React from "react";



interface AssessmentsTabProps {
  assessmentHighlights: Assessment[];
  practiceDecks: PracticeDeck[];
}

/**
 * AssessmentsTab — Displays assessment cadence, drill decks, and skill tools.
 */
export default function AssessmentsTab({
  assessmentHighlights,
  practiceDecks,
}: AssessmentsTabProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-100">
            Assessment & Practice Planner
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">
            Sync exam cadences with drill modes so you can prep proactively.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Assessment Cadence */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
            <h3 className="text-lg font-semibold text-slate-100">
              Key Assessment Cadence
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              {assessmentHighlights.map((assessment) => (
                <li
                  key={assessment.name}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
                >
                  <p className="text-sm font-semibold text-slate-100">
                    {assessment.name}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {assessment.cadence}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {assessment.notes}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Decks */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
            <h3 className="text-lg font-semibold text-slate-100">
              Practice Decks
            </h3>
            <div className="mt-4 grid gap-4">
              {practiceDecks.map((deck) => (
                <div
                  key={deck.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
                >
                  <p className="text-sm font-semibold text-slate-100">
                    {deck.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{deck.focus}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-emerald-200">
                    {deck.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
