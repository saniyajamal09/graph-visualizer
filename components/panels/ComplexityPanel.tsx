"use client";

import { useGraphStore } from "@/lib/store/graphStore";
import { COMPLEXITIES, ALGORITHM_LABELS } from "@/lib/metadata/complexities";

export default function ComplexityPanel() {
  const { selectedAlgorithm } = useGraphStore();

  const info = COMPLEXITIES[selectedAlgorithm];
  if (!info) return null;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700/50 flex items-center justify-between">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Complexity
        </span>
        <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
          {ALGORITHM_LABELS[selectedAlgorithm]}
        </span>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex gap-4">
          <div className="flex-1 bg-slate-800 rounded-lg p-3">
            <p className="text-xs text-slate-500 mb-1">Time</p>
            <p className="text-sm font-mono font-bold text-amber-400">
              {info.time}
            </p>
          </div>
          <div className="flex-1 bg-slate-800 rounded-lg p-3">
            <p className="text-xs text-slate-500 mb-1">Space</p>
            <p className="text-sm font-mono font-bold text-sky-400">
              {info.space}
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          {info.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {info.requiresWeighted && (
            <span className="text-xs bg-yellow-900/40 border border-yellow-700/50 text-yellow-300 px-2 py-0.5 rounded">
              Weighted edges
            </span>
          )}
          {info.requiresDirected && (
            <span className="text-xs bg-blue-900/40 border border-blue-700/50 text-blue-300 px-2 py-0.5 rounded">
              Directed graph
            </span>
          )}
          {info.requiresUndirected && (
            <span className="text-xs bg-green-900/40 border border-green-700/50 text-green-300 px-2 py-0.5 rounded">
              Undirected graph
            </span>
          )}
          {info.requiresTarget && (
            <span className="text-xs bg-purple-900/40 border border-purple-700/50 text-purple-300 px-2 py-0.5 rounded">
              Target node required
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
