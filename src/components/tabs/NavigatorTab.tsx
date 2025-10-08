"use client";

import React, { Suspense } from "react";
import ScholarMap from "@/components/ScholarMap";
import LineageExplorer from "@/components/LineageExplorer";
import WorksTimeline, { type TimelineEntry } from "@/components/WorksTimeline";
import CourseTextCatalog from "@/components/tabs/CourseTextCatalog";

type Scholar = {
  id: string;
  name: string;
  school: string;
  specialties: string[];
  era: {
    start: number;
    end: number;
  };
  teachers: string[];
  students: string[];
  home: string;
  restingPlace?: string;
  bio?: string;
  notableWorks: string[];
};

type Work = {
  id: string;
  title: string;
  authorId: string;
  discipline?: string;
  writtenHijri?: number;
  writtenGregorian?: number;
  studiedStage?: string;
  summary?: string;
  highlights?: string[];
};

type ScholarMapEntry = {
  id: string;
  name: string;
  coords: [number, number];
  birth: string;
  death: string;
  home: string;
  restingPlace?: string;
  specialties: string[];
};

type CourseText = {
  title: string;
  courses: string[];
  disciplines: string[];
  years: string[];
};

interface NavigatorTabProps {
  scholars: Scholar[];
  works: Work[];
  featuredScholar: Scholar;
  featuredWorks: Work[];
  timelineEntries: TimelineEntry[];
  scholarMapPayload: ScholarMapEntry[];
  courseTextCatalog: CourseText[];
}

/**
 * NavigatorTab — Combines scholar map, lineage explorer, works timeline,
 * and course text catalog into one integrated navigator view.
 */
export default function NavigatorTab({
  scholars,
  works,
  featuredScholar,
  featuredWorks,
  timelineEntries,
  scholarMapPayload,
  courseTextCatalog,
}: NavigatorTabProps) {
  return (
    <section className="space-y-10">
      {/* === Scholar Map and Lineage === */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Scholar Map */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
            <h3 className="text-lg font-semibold text-slate-100">
              Global scholar trail
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Plot study journeys, resting places, and specialties for the
              instructors and authors behind the seminary syllabus.
            </p>
            <div className="mt-6 h-[360px] overflow-hidden rounded-2xl border border-slate-800">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    Loading scholar map...
                  </div>
                }
              >
                <ScholarMap scholars={scholarMapPayload} />
              </Suspense>
            </div>
          </div>

          {/* Featured Scholar and Lineage */}
          <aside className="flex flex-col gap-6">
            {/* Featured Scholar */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
              <h3 className="text-lg font-semibold text-slate-100">
                Featured scholar
              </h3>
              {featuredScholar.bio && (
                <p className="text-sm text-slate-400">{featuredScholar.bio}</p>
              )}

              <div className="mt-4 space-y-2 text-xs text-slate-400">
                <p>Home base: {featuredScholar.home}</p>
                <p>Teachers: {featuredScholar.teachers.join(", ")}</p>
                <p>Students: {featuredScholar.students.join(", ")}</p>
              </div>

              {featuredWorks.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Texts in the curriculum
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {featuredWorks.map((work) => (
                      <li
                        key={work.id}
                        className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200"
                      >
                        {work.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Lineage Explorer */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
              <h3 className="text-lg font-semibold text-slate-100">
                Lineage at a glance
              </h3>
              <p className="text-sm text-slate-400">
                Trace how scholars connect across teachers and students to see
                how your coursework fits into the broader intellectual chain.
              </p>
              <div className="mt-5">
                <LineageExplorer
                  scholars={scholars.map((s) => ({
                    id: s.id,
                    name: s.name,
                    school: s.school,
                    specialties: s.specialties,
                    era: s.era,
                    teachers: s.teachers,
                    students: s.students,
                  }))}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* === Works Timeline === */}
      <div className="mx-auto max-w-6xl px-6">
        <WorksTimeline
          entries={timelineEntries}
          renderMeta={(entry) => {
            const workMatch = works.find(
              (work) => work.title === entry.title || work.id === entry.id
            );
            if (workMatch) {
              const author = scholars.find(
                (scholar) => scholar.id === workMatch.authorId
              );
              if (author) {
                return (
                  <span>
                    Authored by {author.name} · Anchored in {author.home}
                  </span>
                );
              }
            }
            if (entry.metadata?.courses && entry.metadata.courses.length > 0) {
              return (
                <span>Courses: {entry.metadata.courses.join(", ")}</span>
              );
            }
            return null;
          }}
        />
      </div>

      {/* === Course Text Catalog === */}
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <CourseTextCatalog courseTextCatalog={courseTextCatalog} />
      </div>
    </section>
  );
}
