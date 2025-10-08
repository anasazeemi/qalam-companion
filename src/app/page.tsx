"use client";

import React, { useMemo, useState } from "react";

import type { Scholar, Work, CourseText } from "@/types/qalam";

// === Shared Components ===
import FeatureTabButtons from "@/components/tabs/FeatureTabButtons";

// === Tab Components ===
import OverviewTab from "@/components/tabs/OverviewTab";
import CurriculumTab from "@/components/tabs/CurriculumTab";
import NavigatorTab from "@/components/tabs/NavigatorTab";
import DirectoryTab from "@/components/tabs/DirectoryTab";
import AssessmentsTab from "@/components/tabs/AssessmentsTab";
import LeadershipTab from "@/components/tabs/LeadershipTab";
import PathwaysTab from "@/components/tabs/PathwaysTab";
import { featureTabs } from "@/components/tabs/FeatureTabButtons";

// === Data ===
import scholarsData from "@/data/scholars.json";
import worksData from "@/data/works.json";
import courseTexts from "@/data/course-texts.json";
import {
  assessmentHighlights,
  curriculum,
  leadershipChecklists,
  pathways,
  practiceDecks,
} from "@/data/curriculum";

import type { LatLngTuple } from "leaflet";
import type { TimelineEntry } from "@/components/WorksTimeline";

// === Initialize Data ===
const scholars = (scholarsData as any[]).map((s) => ({
  ...s,
  coords: [s.coords[0], s.coords[1]] as LatLngTuple,
})) as Scholar[];
const works = worksData as Work[];
const courseTextCatalog = courseTexts as CourseText[];

// === Mission Pillars ===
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


// === Component ===
export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("overview");

  // === Computed Data ===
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
        const metadata = existing.metadata ?? {
          courses: [],
          years: [],
          disciplines: [],
        };
        metadata.courses = Array.from(
          new Set([...(metadata.courses ?? []), ...entry.courses])
        );
        metadata.years = Array.from(
          new Set([...(metadata.years ?? []), ...entry.years])
        );
        metadata.disciplines = Array.from(
          new Set([...(metadata.disciplines ?? []), ...entry.disciplines])
        );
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

  const scholarMapPayload = useMemo(
    () =>
      scholars.map((scholar) => ({
        id: scholar.id,
        name: scholar.name,
        coords: [scholar.coords[0], scholar.coords[1]] as [number, number],
        birth: scholar.lifespan.birth,
        death: scholar.lifespan.death,
        home: scholar.home,
        restingPlace: scholar.restingPlace,
        specialties: scholar.specialties,
      })),
    []
  );

  const featuredScholar =
    scholars.find((scholar) => scholar.id === "marghinani") ?? scholars[0];
  const featuredWorks = works.filter((work) =>
    featuredScholar.notableWorks.includes(work.id)
  );

  const heroMetrics = useMemo(
    () => [
      {
        label: "Courses mapped (Years 3–5)",
        value: curriculum
          .reduce((total, year) => total + year.schedule.length, 0)
          .toString()
          .padStart(2, "0"),
      },
      {
        label: "Instructors linked",
        value: new Set(
          curriculum.flatMap((year) =>
            year.schedule.map((block) => block.instructor)
          )
        )
          .size.toString()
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

  const activeTabMeta = featureTabs.find((tab) => tab.id === activeTab);

  // === Render ===
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-900 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
              Qalam Companion
            </p>
            <p className="text-sm text-slate-400">
              Navigator for the 2025–2026 Seminary Curriculum
            </p>
          </div>

          <FeatureTabButtons
            activeTab={activeTab}
            onSelect={setActiveTab}
            featureTabs={featureTabs}
            variant="top"
            idSuffix="-top"
            ariaLabel="Primary feature navigation"
            className="lg:self-end"
          />
        </div>
      </header>

      {/* Blurb */}
      <section className="mx-auto max-w-6xl px-6 pt-10 text-sm text-slate-400">
        <p>
          {activeTabMeta?.blurb ??
            "Explore the data-driven maps, planners, and trackers that align with the seminary curriculum."}
        </p>
      </section>

      {/* Active Tab */}
      <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
        {activeTab === "overview" && (
          <OverviewTab heroMetrics={heroMetrics} missionPillars={missionPillars} />
        )}

        {activeTab === "curriculum" && (
          <CurriculumTab curriculum={curriculum} />
        )}

        {activeTab === "navigator" && (
          <NavigatorTab
            scholars={scholars}
            works={works}
            featuredScholar={featuredScholar}
            featuredWorks={featuredWorks}
            timelineEntries={timelineEntries}
            scholarMapPayload={scholarMapPayload}
            courseTextCatalog={courseTextCatalog}
          />
        )}

        {activeTab === "directory" && (
          <DirectoryTab
            scholars={scholars}
            works={works}
            courseTextCatalog={courseTextCatalog}
          />
        )}

        {/* Optional Extras */}
        {activeTab === "assessments" && (
          <AssessmentsTab
            assessmentHighlights={assessmentHighlights}
            practiceDecks={practiceDecks}
          />
        )}

        {activeTab === "leadership" && (
          <LeadershipTab leadershipChecklists={leadershipChecklists} />
        )}

        {activeTab === "pathways" && <PathwaysTab pathways={pathways} />}
      </div>
    </main>
  );
}
