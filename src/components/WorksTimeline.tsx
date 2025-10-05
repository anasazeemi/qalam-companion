import type { ReactNode } from "react";

export type TimelineEntry = {
  id: string;
  title: string;
  discipline?: string;
  writtenHijri?: number;
  writtenGregorian?: number;
  studiedStage?: string;
  summary?: string;
  highlights?: string[];
  metadata?: {
    courses?: string[];
    years?: string[];
    disciplines?: string[];
  };
};

interface WorksTimelineProps {
  entries: TimelineEntry[];
  renderMeta?: (entry: TimelineEntry) => ReactNode;
}

export default function WorksTimeline({ entries, renderMeta }: WorksTimelineProps) {
  const ordered = [...entries].sort((a, b) => {
    const left = a.writtenHijri ?? Number.MAX_SAFE_INTEGER;
    const right = b.writtenHijri ?? Number.MAX_SAFE_INTEGER;
    if (left !== right) {
      return left - right;
    }
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/40">
      <div className="flex flex-col gap-6">
        <header>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Textual Timeline</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">Seminary canon across the centuries</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Track when each core text entered the tradition and where it lives inside the Qalam curriculum today.
          </p>
        </header>

        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-emerald-500/40 via-emerald-500/10 to-transparent" />
          <div className="relative flex gap-10 overflow-x-auto pb-4 pt-6">
            {ordered.map((entry, index) => {
              const badgeLabel = entry.studiedStage || entry.metadata?.years?.join(", ") || "Curriculum";
              const bulletPoints = entry.highlights && entry.highlights.length > 0 ? [...entry.highlights] : [];

              if (bulletPoints.length === 0) {
                const courses = entry.metadata?.courses;
                const disciplines = entry.metadata?.disciplines;
                if (courses && courses.length > 0) {
                  bulletPoints.push(`Courses: ${courses.join(", ")}`);
                }
                if (disciplines && disciplines.length > 0) {
                  bulletPoints.push(`Disciplines: ${disciplines.join(", ")}`);
                }
              }

              return (
                <article
                  key={entry.id}
                  className="min-w-[220px] max-w-xs flex-1 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg shadow-black/25 backdrop-blur"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-emerald-300">
                      {entry.writtenHijri != null ? `${entry.writtenHijri} AH` : "Undated"}
                    </span>
                    <span className="text-sm text-slate-500">
                      {entry.writtenGregorian != null ? `${entry.writtenGregorian} CE` : "Curriculum"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-100">{entry.title}</h3>
                  {entry.discipline ? <p className="text-sm text-slate-400">{entry.discipline}</p> : null}
                  {entry.summary ? <p className="mt-3 text-sm text-slate-300">{entry.summary}</p> : null}
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-emerald-200">
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1">{badgeLabel}</span>
                    <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2 py-1 text-slate-200">
                      Node {index + 1}
                    </span>
                  </div>
                  {bulletPoints.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-xs text-slate-400">
                      {bulletPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {renderMeta ? (
                    <div className="mt-4 text-xs text-slate-500">{renderMeta(entry)}</div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}