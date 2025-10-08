"use client";

import React from "react";

type Checklist = {
  title: string;
  items: string[];
};

interface LeadershipTabProps {
  leadershipChecklists: Checklist[];
}

/**
 * LeadershipTab — Displays community and leadership checklists.
 */
export default function LeadershipTab({
  leadershipChecklists,
}: LeadershipTabProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">
          Community & Leadership Tracker
        </h2>
        <p className="max-w-3xl text-sm text-slate-400">
          Log leadership hours, event ops, and khutbah reps in one place.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {leadershipChecklists.map((checklist) => (
          <div
            key={checklist.title}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30"
          >
            <p className="text-lg font-semibold text-slate-100">
              {checklist.title}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {checklist.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
