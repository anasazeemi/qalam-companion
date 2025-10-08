"use client";

import React from "react";
import CourseTextCatalog from "@/components/tabs/CourseTextCatalog";

type Scholar = {
  id: string;
  name: string;
  name_ar: string;
  school: string;
  specialties: string[];
  home: string;
  lifespan: {
    birth: string;
    death: string;
  };
  bio: string;
  notableWorks: string[];
};

type Work = {
  id: string;
  title: string;
};

type CourseText = {
  title: string;
  courses: string[];
  disciplines: string[];
  years: string[];
};

interface DirectoryTabProps {
  scholars: Scholar[];
  works: Work[];
  courseTextCatalog: CourseText[];
}

/**
 * DirectoryTab — Scholar directory listing with bios, specialties,
 * and curricular touchpoints.
 *
 * Props:
 * - scholars: all scholars to display
 * - works: list of works to resolve notable work titles
 * - courseTextCatalog: for reuse in bottom section
 */
export default function DirectoryTab({
  scholars,
  works,
  courseTextCatalog,
}: DirectoryTabProps) {
  return (
    <section className="space-y-10">
      {/* === Scholar Directory === */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-100">
            Scholar Directory
          </h2>
          <p className="max-w-3xl text-sm text-slate-400">
            Biographical context, specialties, and curricular touchpoints for
            every instructor and featured author.
          </p>
        </div>

        <ul className="mt-8 grid gap-6 lg:grid-cols-2">
          {scholars.map((scholar) => (
            <li
              key={scholar.id}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-black/20"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-slate-100">
                    {scholar.name}
                  </p>
                  <p className="text-sm text-slate-400">{scholar.name_ar}</p>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-300">
                  {scholar.school}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-300">
                {scholar.lifespan.birth} – {scholar.lifespan.death}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Anchored in {scholar.home}
              </p>
              <p className="mt-3 text-sm text-slate-300">{scholar.bio}</p>

              {/* Specialties */}
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                {scholar.specialties.map((field) => (
                  <span
                    key={field}
                    className="rounded-full bg-slate-800 px-3 py-1"
                  >
                    {field}
                  </span>
                ))}
              </div>

              {/* Works */}
              <div className="mt-4 text-xs text-slate-400">
                <p className="uppercase tracking-wide text-slate-500">
                  Curricular touchpoints
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {scholar.notableWorks.map((workId) => {
                    const work = works.find((entry) => entry.id === workId);
                    return (
                      <span
                        key={workId}
                        className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-200"
                      >
                        {work ? work.title : workId}
                      </span>
                    );
                  })}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* === Course Text Catalog === */}
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <CourseTextCatalog courseTextCatalog={courseTextCatalog} />
      </div>
    </section>
  );
}
