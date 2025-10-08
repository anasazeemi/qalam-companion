"use client";

import React from "react";

type Pathway = {
  name: string;
  description: string;
  triggers: string[];
  highlights: string[];
};

interface PathwaysTabProps {
  pathways: Pathway[];
}

/**
 * PathwaysTab — Displays specialization and advising readiness indicators.
 */
export default function PathwaysTab({ pathways }: PathwaysTabProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">
          Pathways & Advising
        </h2>
        <p className="max-w-3xl text-sm text-slate-400">
          Track readiness for hadith specialization, ifta mentorship, and
          community leadership residencies.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {pathways.map((pathway) => (
          <div
            key={pathway.name}
            className="flex flex-col gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30"
          >
            {/* Overview */}
            <div>
              <p className="text-lg font-semibold text-slate-100">
                {pathway.name}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {pathway.description}
              </p>
            </div>

            {/* Triggers */}
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Triggers
              </p>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {pathway.triggers.map((trigger) => (
                  <li key={trigger} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />
                    <span>{trigger}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Highlights
              </p>
              <ul className="mt-2 space-y-2 text-sm text-emerald-200">
                {pathway.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
