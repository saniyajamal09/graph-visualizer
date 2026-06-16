"use client";

import { useGraphStore } from "@/lib/store/graphStore";

const TYPE_ICONS: Record<string, string> = {
  "visit-node": "👁",
  "process-node": "⚙",
  "inspect-edge": "🔍",
  "relax-edge": "⚡",
  "finalize-node": "✅",
  "finalize-edge": "🔗",
  backtrack: "↩",
  "update-structure": "📋",
  complete: "🏁",
  error: "⚠",
};

const TYPE_COLORS: Record<string, string> = {
  "visit-node": "text-sky-300",
  "process-node": "text-amber-300",
  "inspect-edge": "text-yellow-300",
  "relax-edge": "text-blue-300",
  "finalize-node": "text-green-300",
  "finalize-edge": "text-emerald-300",
  backtrack: "text-orange-300",
  "update-structure": "text-slate-300",
  complete: "text-green-400",
  error: "text-red-400",
};

export default function StepExplanationPanel() {
  const { steps, currentStepIndex } = useGraphStore();

  const currentStep = steps[currentStepIndex];

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700/50">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Step Explanation
        </span>
      </div>
      <div className="p-4 min-h-[80px]">
        {!currentStep ? (
          <p className="text-xs text-slate-500 italic">
            Run an algorithm to see step-by-step explanations here.
          </p>
        ) : (
          <div className="flex gap-3">
            <span className="text-xl leading-none mt-0.5">
              {TYPE_ICONS[currentStep.type] ?? "📌"}
            </span>
            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  TYPE_COLORS[currentStep.type] ?? "text-slate-300"
                }`}
              >
                {currentStep.explanation}
              </p>
              {currentStep.nodeIds && currentStep.nodeIds.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {currentStep.nodeIds.map((nid) => (
                    <span
                      key={nid}
                      className="text-xs bg-slate-800 border border-slate-600 text-slate-300 px-2 py-0.5 rounded-full"
                    >
                      {nid}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
