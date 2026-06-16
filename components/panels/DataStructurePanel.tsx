"use client";

import { useGraphStore } from "@/lib/store/graphStore";

export default function DataStructurePanel() {
  const { steps, currentStepIndex } = useGraphStore();

  const currentStep = steps[currentStepIndex];

  if (!currentStep) return null;

  const hasDistances =
    currentStep.distances &&
    Object.keys(currentStep.distances).length > 0;

  const hasScores =
    currentStep.scores && Object.keys(currentStep.scores).length > 0;

  const hasDS =
    currentStep.dataStructure && currentStep.dataStructure.values.length > 0;

  if (!hasDistances && !hasScores && !hasDS) return null;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700/50">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Data Structure
        </span>
      </div>
      <div className="p-3 space-y-3">
        {/* Queue / Stack / PQ */}
        {hasDS && (
          <div>
            <p className="text-xs text-slate-500 font-semibold mb-2">
              {currentStep.dataStructure!.label}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {currentStep.dataStructure!.values.length === 0 ? (
                <span className="text-xs text-slate-600 italic">empty</span>
              ) : (
                currentStep.dataStructure!.values.map((v, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-800 border border-slate-600 text-slate-200 px-2 py-0.5 rounded font-mono"
                  >
                    {v}
                  </span>
                ))
              )}
            </div>
          </div>
        )}

        {/* Distance table */}
        {hasDistances && (
          <div>
            <p className="text-xs text-slate-500 font-semibold mb-2">
              Distance Table
            </p>
            <div className="grid grid-cols-4 gap-1">
              {Object.entries(currentStep.distances!).map(([nodeId, dist]) => (
                <div
                  key={nodeId}
                  className="bg-slate-800 rounded p-1.5 text-center"
                >
                  <div className="text-xs font-bold text-slate-300">{nodeId}</div>
                  <div className="text-xs font-mono text-amber-300">
                    {dist === Infinity ? "∞" : dist}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* A* scores */}
        {hasScores && (
          <div>
            <p className="text-xs text-slate-500 font-semibold mb-2">
              A* Scores (g / h / f)
            </p>
            <div className="space-y-1">
              {Object.entries(currentStep.scores!).map(([nodeId, score]) => (
                <div
                  key={nodeId}
                  className="flex items-center gap-2 bg-slate-800 rounded px-2 py-1"
                >
                  <span className="text-xs font-bold text-slate-300 w-4">
                    {nodeId}
                  </span>
                  <span className="text-xs font-mono text-sky-300">
                    g:{score.g === Infinity ? "∞" : score.g}
                  </span>
                  <span className="text-xs font-mono text-purple-300">
                    h:{score.h}
                  </span>
                  <span className="text-xs font-mono text-amber-300">
                    f:{score.f === Infinity ? "∞" : score.f}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
