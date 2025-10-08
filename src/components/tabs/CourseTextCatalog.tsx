"use client";

import React from "react";

type CourseText = {
  title: string;
  courses: string[];
  disciplines: string[];
  years: string[];
};

interface CourseTextCatalogProps {
  courseTextCatalog: CourseText[];
  className?: string;
}

/**
 * CourseTextCatalog — Displays all seminary course texts with their disciplines, years, and course codes.
 *
 * Props:
 * - courseTextCatalog: array of course text entries
 * - className (optional): for custom styling or spacing in parent sections
 */
export default function CourseTextCatalog({
  courseTextCatalog,
  className = "",
}: CourseTextCatalogProps) {
  return (
    <div
      className={`rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            Course text catalog
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Every assigned text from Years 3–5, mapped back to its discipline
            and course codes.
          </p>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
          {courseTextCatalog.length} texts
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {courseTextCatalog.map((text) => (
          <div
            key={text.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
          >
            <p className="text-sm font-semibold text-slate-100">{text.title}</p>

            {text.disciplines.length > 0 && (
              <p className="mt-1 text-xs uppercase tracking-wide text-emerald-200">
                {text.disciplines.join(", ")}
              </p>
            )}

            {text.years.length > 0 && (
              <p className="mt-2 text-xs text-slate-400">
                Years: {text.years.join(", ")}
              </p>
            )}

            <p className="mt-1 text-xs text-slate-400">
              Courses: {text.courses.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
