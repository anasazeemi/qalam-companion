"use client";

import { useMemo, useState } from "react";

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
};

interface LineageExplorerProps {
  scholars: Scholar[];
}

function buildNeighborMap(scholars: Scholar[]): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();

  for (const scholar of scholars) {
    if (!map.has(scholar.id)) {
      map.set(scholar.id, new Set());
    }

    const neighbors = map.get(scholar.id)!;
    for (const teacherId of scholar.teachers) {
      neighbors.add(teacherId);
      if (!map.has(teacherId)) {
        map.set(teacherId, new Set([scholar.id]));
      } else {
        map.get(teacherId)!.add(scholar.id);
      }
    }

    for (const studentId of scholar.students) {
      neighbors.add(studentId);
      if (!map.has(studentId)) {
        map.set(studentId, new Set([scholar.id]));
      } else {
        map.get(studentId)!.add(scholar.id);
      }
    }
  }

  return map;
}

function findPath(
  startId: string,
  targetId: string,
  neighborMap: Map<string, Set<string>>
): string[] | null {
  if (startId === targetId) {
    return [startId];
  }

  const queue: Array<{ id: string; path: string[] }> = [{
    id: startId,
    path: [startId],
  }];
  const visited = new Set<string>([startId]);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const neighbors = neighborMap.get(current.id);
    if (!neighbors) continue;

    for (const neighbor of neighbors) {
      if (visited.has(neighbor)) continue;
      const newPath = [...current.path, neighbor];
      if (neighbor === targetId) {
        return newPath;
      }
      visited.add(neighbor);
      queue.push({ id: neighbor, path: newPath });
    }
  }

  return null;
}

export default function LineageExplorer({ scholars }: LineageExplorerProps) {
  const [sourceId, setSourceId] = useState(scholars[0]?.id ?? "");
  const [targetId, setTargetId] = useState(scholars[1]?.id ?? "");

  const neighborMap = useMemo(() => buildNeighborMap(scholars), [scholars]);
  const path = useMemo(() => {
    if (!sourceId || !targetId || neighborMap.size === 0) {
      return null;
    }
    return findPath(sourceId, targetId, neighborMap);
  }, [neighborMap, sourceId, targetId]);

  const labelById = useMemo(() => {
    const map = new Map<string, Scholar>();
    for (const scholar of scholars) {
      map.set(scholar.id, scholar);
    }
    return map;
  }, [scholars]);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7 shadow-xl shadow-black/30">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">
            Lineage Explorer
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">
            Trace scholarly connections
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Select two scholars to map their chain of influence across teachers,
            commentators, and students in the Hanafi tradition.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-200">
          <span className="block text-xs uppercase tracking-wide text-slate-400">
            Starting scholar
          </span>
          <select
            value={sourceId}
            onChange={(event) => setSourceId(event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none"
          >
            {scholars.map((scholar) => (
              <option key={scholar.id} value={scholar.id}>
                {scholar.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          <span className="block text-xs uppercase tracking-wide text-slate-400">
            Target scholar
          </span>
          <select
            value={targetId}
            onChange={(event) => setTargetId(event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none"
          >
            {scholars.map((scholar) => (
              <option key={scholar.id} value={scholar.id}>
                {scholar.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        {path && path.length > 0 ? (
          <ol className="flex flex-col gap-4">
            {path.map((id, index) => {
              const scholar = labelById.get(id);
              if (!scholar) return null;
              const isLast = index === path.length - 1;
              return (
                <li key={id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-semibold text-emerald-300">
                      {index + 1}
                    </span>
                    {!isLast && (
                      <span className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-emerald-400/60 to-emerald-400/0" />
                    )}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-100">
                      {scholar.name}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-emerald-300/80">
                      {scholar.school} · {scholar.specialties.join(", ")}
                    </p>
                    <p className="text-xs text-slate-400">
                      Active {scholar.era.start} – {scholar.era.end} CE
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="text-sm text-slate-400">
            No direct transmission path surfaced between these selections yet.
            Try tracing through a shared teacher or commentator.
          </div>
        )}
      </div>
    </div>
  );
}