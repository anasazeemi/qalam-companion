"use client";

import React from "react";

type CurriculumPrep = {
  title: string;
  detail: string;
};

type CurriculumBlock = {
  period: string;
  time: string;
  course: string;
  cadence: string;
  instructor: string;
  text: string;
  prep: CurriculumPrep[];
};

type CurriculumYear = {
  id: string;
  label: string;
  theme: string;
  summary: string;
  schedule: CurriculumBlock[];
  milestones: string[];
};

interface CurriculumTabProps {
  curriculum: CurriculumYear[];
}

/**
 * CurriculumTab — Displays all curriculum years, periods, instructors, and milestones.
 *
 * Props:
 * - curriculum: structured data for Years 3–5 including schedule and milestones.
 */
export default function CurriculumTab({ curriculum }: CurriculumTabProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-100">
            Curriculum Intelligence
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">
            Every period from Years 3–5 is mapped with prep rhythms, core texts,
            and cohort milestones.
          </p>
        </div>

        {/* Year Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {curriculum.map((year) => (
            <article
              key={year.id}
              className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30"
            >
              {/* Year Header */}
              <header className="space-y-2">
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/80">
                  {year.label}
                </p>
                <h3 className="text-xl font-semibold text-slate-100">
                  {year.theme}
                </h3>
                <p className="text-sm text-slate-400">{year.summary}</p>
              </header>

              {/* Class Schedule */}
              <div className="space-y-4">
                {year.schedule.map((block) => (
                  <div
                    key={`${year.id}-${block.period}-${block.course}`}
                    className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-2 text-xs uppercase tracking-wide text-slate-500">
                      <span>{block.period}</span>
                      <span>{block.time}</span>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-slate-100">
                      {block.course}
                    </p>
                    <p className="text-xs text-slate-400">{block.cadence}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      Instructor: {block.instructor}
                    </p>
                    <p className="mt-2 text-xs text-emerald-200">
                      Primary text: {block.text}
                    </p>

                    {/* Prep Items */}
                    <ul className="mt-3 space-y-2 text-xs text-slate-300">
                      {block.prep.map((prep) => (
                        <li
                          key={prep.title}
                          className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
                        >
                          <p className="font-medium text-slate-100/90">
                            {prep.title}
                          </p>
                          <p className="mt-1 text-slate-300">{prep.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Milestones */}
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                <p className="text-xs uppercase tracking-wide text-emerald-200">
                  Milestones
                </p>
                <ul className="mt-2 space-y-2 text-sm text-emerald-100">
                  {year.milestones.map((milestone) => (
                    <li key={milestone} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
