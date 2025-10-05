"use client";

import { Suspense, useMemo, useState } from "react";
import ScholarMap from "@/components/ScholarMap";
import LineageExplorer from "@/components/LineageExplorer";
import WorksTimeline, { type TimelineEntry } from "@/components/WorksTimeline";
import scholarsData from "@/data/scholars.json";
import worksData from "@/data/works.json";
import {
  assessmentHighlights,
  curriculum,
  leadershipChecklists,
  pathways,
  practiceDecks,
} from "@/data/curriculum";
import courseTexts from "@/data/course-texts.json";

import type { LatLngTuple } from "leaflet";

type Scholar = {
  id: string;
  name: string;
  name_ar: string;
  school: string;
  specialties: string[];
  home: string;
  restingPlace?: string;
  coords: LatLngTuple;
  teachers: string[];
  students: string[];
  notableWorks: string[];
  journeys: Array<{
    period: string;
    location: string;
    note: string;
  }>;
  bio: string;
  era: {
    start: number;
    end: number;
  };
  lifespan: {
    birth: string;
    death: string;
  };
};

type Work = {
  id: string;
  title: string;
  title_ar: string;
  authorId: string;
  discipline: string;
  writtenHijri: number;
  writtenGregorian: number;
  studiedStage: string;
  summary: string;
  highlights: string[];
};

type CourseText = {
  title: string;
  courses: string[];
  disciplines: string[];
  years: string[];
};

type FeatureTab = {
  id: string;
  label: string;
  blurb: string;
};

type FeatureTabButtonsProps = {
  activeTab: string;
  onSelect: (id: string) => void;
  variant?: "top" | "section";
  ariaLabel?: string;
  idSuffix?: string;
  className?: string;
};

const scholars = scholarsData as Scholar[];
const works = worksData as Work[];
const courseTextCatalog = courseTexts as CourseText[];

const missionPillars = [
  {
    title: "Education (Ta'lim)",
    detail:
      "Pair classical texts with prep checklists, vocabulary helpers, and post-class reflections so study circles stay on pace.",
  },
  {
    title: "Spiritual Development (Tarbiyah)",
    detail:
      "Surface prompts from Mukhtasar Minhaj al-Qasidin and the Working in the Community labs to ground growth in lived practice.",
  },
  {
    title: "Fellowship (Suhbah)",
    detail:
      "Anchor peer study, event planning, and feedback loops so cohorts can carry each other through readings, tajwid drills, and khutbah rehearsals.",
  },
];

const featureTabs: FeatureTab[] = [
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

function FeatureTabButtons({
  activeTab,
  onSelect,
  variant = "section",
  ariaLabel = "Feature navigation",
  idSuffix = "",
  className = "",
}: FeatureTabButtonsProps) {
  const containerBase =
    variant === "top"
      ? "flex flex-wrap items-center gap-2 rounded-full border border-slate-800/60 bg-slate-950/80 px-4 py-2"
      : "flex flex-wrap gap-3 rounded-3xl border border-slate-800 bg-slate-900/70 p-3";

  return (
    <div role="tablist" aria-label={ariaLabel} className={`${containerBase}${className ? ` ${className}` : ""}`}>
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
            className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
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

function CourseTextCatalog({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30${className ? ` ${className}` : ""}`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Course text catalog</h3>
          <p className="mt-2 text-sm text-slate-400">
            Every assigned text from Years 3-5, mapped back to its discipline and course codes.
          </p>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
          {courseTextCatalog.length} texts
        </span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {courseTextCatalog.map((text) => (
          <div key={text.title} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-sm font-semibold text-slate-100">{text.title}</p>
            {text.disciplines.length > 0 ? (
              <p className="mt-1 text-xs uppercase tracking-wide text-emerald-200">
                {text.disciplines.join(", ")}
              </p>
            ) : null}
            {text.years.length > 0 ? (
              <p className="mt-2 text-xs text-slate-400">Years: {text.years.join(", ")}</p>
            ) : null}
            <p className="mt-1 text-xs text-slate-400">Courses: {text.courses.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>(featureTabs[0]?.id ?? "overview");
  const activeTabMeta = featureTabs.find((tab) => tab.id === activeTab);

  const timelineEntries = useMemo(() => {
    const map = new Map<string, TimelineEntry>();

    works.forEach((work) => {
      map.set(work.title, {
        id: work.id,
        title: work.title,
        discipline: work.discipline,
        writtenHijri: work.writtenHijri,
        writtenGregorian: work.writtenGregorian,
        studiedStage: work.studiedStage,
        summary: work.summary,
        highlights: work.highlights,
        metadata: {
          courses: [],
          years: [],
          disciplines: [work.discipline],
        },
      });
    });

    courseTextCatalog.forEach((entry, index) => {
      const existing = map.get(entry.title);
      if (existing) {
        const metadata = existing.metadata ?? { courses: [], years: [], disciplines: [] };
        metadata.courses = Array.from(new Set([...(metadata.courses ?? []), ...entry.courses]));
        metadata.years = Array.from(new Set([...(metadata.years ?? []), ...entry.years]));
        metadata.disciplines = Array.from(new Set([...(metadata.disciplines ?? []), ...entry.disciplines]));
        existing.metadata = metadata;
      } else {
        map.set(entry.title, {
          id: `course-text-${index}`,
          title: entry.title,
          discipline: entry.disciplines[0],
          studiedStage: entry.years.join(", "),
          metadata: {
            courses: entry.courses,
            years: entry.years,
            disciplines: entry.disciplines,
          },
          writtenHijri: undefined,
          writtenGregorian: undefined,
          summary: undefined,
          highlights: [],
        });
      }
    });

    return Array.from(map.values());
  }, []);

  // timeline display mode: 'author' for author chronology, 'curriculum' for studied stage
  const [timelineMode, setTimelineMode] = useState<"author" | "curriculum">("author");

  const timelineEntriesWithAuthor = useMemo(() => {
    // attach authorEraStart when available
    const authorByWork = new Map<string, { start?: number }>();
    for (const scholar of scholars) {
      for (const workId of scholar.notableWorks) {
        authorByWork.set(workId, { start: scholar.era?.start });
      }
    }

    return timelineEntries.map((entry) => {
      // try to find a work by title match in works list to get author id
      const workMatch = works.find((w) => w.title === entry.title || w.id === entry.id);
      const authorEraStart = workMatch ? scholars.find((s) => s.id === workMatch.authorId)?.era?.start : undefined;
      return {
        ...entry,
        metadata: {
          ...(entry.metadata ?? {}),
          authorEraStart: authorEraStart,
        },
      } as typeof entry & { metadata: { authorEraStart?: number } };
    });
  }, [timelineEntries]);

  const scholarMapPayload = useMemo(
    () =>
      scholars.map((scholar) => ({
        id: scholar.id,
        name: scholar.name,
        coords: scholar.coords,
        birth: scholar.lifespan.birth,
        death: scholar.lifespan.death,
        home: scholar.home,
        restingPlace: scholar.restingPlace,
        specialties: scholar.specialties,
      })),
    []
  );

  const featuredScholar = scholars.find((scholar) => scholar.id === "marghinani") ?? scholars[0];
  const featuredWorks = works.filter((work) => featuredScholar.notableWorks.includes(work.id));

  const heroMetrics = useMemo(
    () => [
      {
        label: "Courses mapped (Years 3-5)",
        value: curriculum.reduce((total, year) => total + year.schedule.length, 0).toString().padStart(2, "0"),
      },
      {
        label: "Instructors linked",
        value: new Set(curriculum.flatMap((year) => year.schedule.map((block) => block.instructor))).size
          .toString()
          .padStart(2, "0"),
      },
      {
        label: "Primary texts tracked",
        value: courseTextCatalog.length.toString().padStart(2, "0"),
      },
      {
        label: "Scholars catalogued",
        value: scholars.length.toString().padStart(2, "0"),
      },
    ],
    []
  );

  const renderTabContent = (tabId: string) => {
    if (tabId === "overview") {
      return (
        <>
          <section className="relative overflow-hidden border-b border-slate-900 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 lg:flex-row lg:items-end lg:gap-16">
              <div className="flex-1 space-y-8">
                <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">Qalam Companion</p>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                  One workspace for the last three years of the alimiyyah program.
                </h1>
                <p className="max-w-2xl text-lg text-slate-300">
                  Keep Sharh al-Wiqayah prep, Mirqat commentary notes, tafsir exams, tajwid isnad logs, and community leadership deliverables in sync.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-5 shadow-md shadow-emerald-950/40"
                    >
                      <p className="text-3xl font-semibold text-emerald-200">{metric.value}</p>
                      <p className="mt-2 text-xs uppercase tracking-wide text-emerald-100/80">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <aside className="flex max-w-lg flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/40">
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Mission alignment</h2>
                <ul className="space-y-5 text-sm text-slate-300">
                  {missionPillars.map((pillar) => (
                    <li key={pillar.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                      <p className="text-sm font-semibold text-slate-100">{pillar.title}</p>
                      <p className="mt-2 text-sm text-slate-300">{pillar.detail}</p>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </section>
          <section className="mx-auto max-w-6xl px-6 py-16">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
              <h2 className="text-lg font-semibold text-slate-100">How to navigate</h2>
              <p className="mt-3 text-sm text-slate-400">
                Use the tabs above to jump between the curriculum planner, navigator, assessment tracker, community tooling, advising pathways, and scholar directory.
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Each tab keeps a single responsibility in focus so the companion never collapses into one long scroll.
              </p>
            </div>
          </section>
        </>
      );
    }

    if (tabId === "curriculum") {
      return (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-slate-100">Curriculum intelligence</h2>
              <p className="max-w-3xl text-sm text-slate-400">
                Every period from Years 3-5 is mapped with prep rhythms, core texts, and cohort milestones.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {curriculum.map((year) => (
                <article
                  key={year.id}
                  className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30"
                >
                  <header className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/80">{year.label}</p>
                    <h3 className="text-xl font-semibold text-slate-100">{year.theme}</h3>
                    <p className="text-sm text-slate-400">{year.summary}</p>
                  </header>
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
                        <p className="mt-2 text-sm font-semibold text-slate-100">{block.course}</p>
                        <p className="text-xs text-slate-400">{block.cadence}</p>
                        <p className="mt-2 text-xs text-slate-400">Instructor: {block.instructor}</p>
                        <p className="mt-2 text-xs text-emerald-200">Primary text: {block.text}</p>
                        <ul className="mt-3 space-y-2 text-xs text-slate-300">
                          {block.prep.map((prep) => (
                            <li key={prep.title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                              <p className="font-medium text-slate-100/90">{prep.title}</p>
                              <p className="mt-1 text-slate-300">{prep.detail}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                    <p className="text-xs uppercase tracking-wide text-emerald-200">Milestones</p>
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

    if (tabId === "navigator") {
      return (
        <section className="space-y-10">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
                <h3 className="text-lg font-semibold text-slate-100">Global scholar trail</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Plot study journeys, resting places, and specialties for the instructors and authors behind the seminary syllabus.
                </p>
                <div className="mt-6 h-[360px] overflow-hidden rounded-2xl border border-slate-800">
                  <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-slate-400">Loading scholar map...</div>}>
                    <ScholarMap scholars={scholarMapPayload} />
                  </Suspense>
                </div>
              </div>
              <aside className="flex flex-col gap-6">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
                  <h3 className="text-lg font-semibold text-slate-100">Featured scholar</h3>
                  <p className="text-sm text-slate-400">{featuredScholar.bio}</p>
                  <div className="mt-4 space-y-2 text-xs text-slate-400">
                    <p>Home base: {featuredScholar.home}</p>
                    <p>Teachers: {featuredScholar.teachers.join(", ")}</p>
                    <p>Students: {featuredScholar.students.join(", ")}</p>
                  </div>
                  {featuredWorks.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-xs uppercase tracking-wide text-slate-400">Texts in the curriculum</p>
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
                  ) : null}
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
                  <h3 className="text-lg font-semibold text-slate-100">Lineage at a glance</h3>
                  <p className="text-sm text-slate-400">
                    Trace how scholars connect across teachers and students to see how your coursework fits into the broader intellectual chain.
                  </p>
                  <div className="mt-5">
                    <LineageExplorer
                      scholars={scholars.map((scholar) => ({
                        id: scholar.id,
                        name: scholar.name,
                        school: scholar.school,
                        specialties: scholar.specialties,
                        era: scholar.era,
                        teachers: scholar.teachers,
                        students: scholar.students,
                      }))}
                    />
                  </div>
                </div>
              </aside>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-6">
            <WorksTimeline
              entries={timelineEntries}
              renderMeta={(entry) => {
                const workMatch = works.find((work) => work.title === entry.title);
                if (workMatch) {
                  const author = scholars.find((scholar) => scholar.id === workMatch.authorId);
                  if (author) {
                    return (
                      <span>
                        Authored by {author.name} | Anchored in {author.home}
                      </span>
                    );
                  }
                }
                if (entry.metadata?.courses && entry.metadata.courses.length > 0) {
                  return <span>Courses: {entry.metadata.courses.join(", ")}</span>;
                }
                return null;
              }}
            />
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-16">
            <CourseTextCatalog />
          </div>
        </section>
      );
    }

    if (tabId === "assessments") {
      return (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-slate-100">Assessment & practice planner</h2>
              <p className="max-w-3xl text-sm text-slate-400">
                Sync exam cadences with drill modes so you can prep proactively.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
                <h3 className="text-lg font-semibold text-slate-100">Key assessment cadence</h3>
                <ul className="mt-4 space-y-4 text-sm text-slate-300">
                  {assessmentHighlights.map((assessment) => (
                    <li key={assessment.name} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                      <p className="text-sm font-semibold text-slate-100">{assessment.name}</p>
                      <p className="text-xs uppercase tracking-wide text-slate-500">{assessment.cadence}</p>
                      <p className="mt-2 text-sm text-slate-300">{assessment.notes}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30">
                <h3 className="text-lg font-semibold text-slate-100">Practice decks</h3>
                <div className="mt-4 grid gap-4">
                  {practiceDecks.map((deck) => (
                    <div key={deck.title} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                      <p className="text-sm font-semibold text-slate-100">{deck.title}</p>
                      <p className="mt-1 text-sm text-slate-300">{deck.focus}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-emerald-200">
                        {deck.tools.map((tool) => (
                          <span key={tool} className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1">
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

    if (tabId === "leadership") {
      return (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-100">Community & leadership tracker</h2>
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
                <p className="text-lg font-semibold text-slate-100">{checklist.title}</p>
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

    if (tabId === "pathways") {
      return (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-100">Pathways & advising</h2>
            <p className="max-w-3xl text-sm text-slate-400">
              Track readiness for hadith specialization, ifta mentorship, and community leadership residencies.
            </p>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {pathways.map((pathway) => (
              <div
                key={pathway.name}
                className="flex flex-col gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/30"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-100">{pathway.name}</p>
                  <p className="mt-2 text-sm text-slate-300">{pathway.description}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Triggers</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-300">
                    {pathway.triggers.map((trigger) => (
                      <li key={trigger} className="flex gap-2">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300" />
                        <span>{trigger}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Highlights</p>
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

    return (
      <section className="space-y-10">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-100">Scholar directory</h2>
            <p className="max-w-3xl text-sm text-slate-400">
              Biographical context, specialties, and curricular touchpoints for every instructor and featured author.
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
                    <p className="text-lg font-semibold text-slate-100">{scholar.name}</p>
                    <p className="text-sm text-slate-400">{scholar.name_ar}</p>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-300">
                    {scholar.school}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  {scholar.lifespan.birth} - {scholar.lifespan.death}
                </p>
                <p className="mt-2 text-sm text-slate-400">Anchored in {scholar.home}</p>
                <p className="mt-3 text-sm text-slate-300">{scholar.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                  {scholar.specialties.map((field) => (
                    <span key={field} className="rounded-full bg-slate-800 px-3 py-1">
                      {field}
                    </span>
                  ))}
                </div>
                <div className="mt-4 text-xs text-slate-400">
                  <p className="uppercase tracking-wide text-slate-500">Curricular touchpoints</p>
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
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <CourseTextCatalog />
        </div>
      </section>
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-900 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">Qalam Companion</p>
            <p className="text-sm text-slate-400">Navigator for the 2025-2026 seminary curriculum</p>
          </div>
          <FeatureTabButtons
            activeTab={activeTab}
            onSelect={setActiveTab}
            variant="top"
            idSuffix="-top"
            ariaLabel="Primary feature navigation"
            className="lg:self-end"
          />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-10 text-sm text-slate-400">
        <p>
          {activeTabMeta?.blurb ?? "Explore the data-driven maps, planners, and trackers that align with the seminary curriculum."}
        </p>
      </section>

      <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
        {renderTabContent(activeTab)}
      </div>
    </main>
  );
}
