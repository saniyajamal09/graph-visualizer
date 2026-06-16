"use client";

import { useGraphStore } from "@/lib/store/graphStore";
import { PSEUDOCODE } from "@/lib/metadata/pseudocode";

export default function PseudocodePanel() {
  const { selectedAlgorithm, steps, currentStepIndex } = useGraphStore();

  const pseudo = PSEUDOCODE[selectedAlgorithm];
  const currentStep = steps[currentStepIndex];
  const highlightedLine = currentStep?.highlightedLine;

  if (!pseudo) return null;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-700/50 flex items-center gap-2">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Pseudocode
        </span>
      </div>
      <div className="p-3">
        <pre className="text-xs leading-6 font-mono">
          {pseudo.lines.map((line, idx) => (
            <div
              key={idx}
              className={`px-2 rounded transition-colors duration-200 ${
                highlightedLine === idx
                  ? "bg-amber-500/20 text-amber-300 border-l-2 border-amber-400"
                  : "text-slate-400 border-l-2 border-transparent"
              }`}
            >
              <span className="text-slate-600 mr-3 select-none w-4 inline-block text-right">
                {idx + 1}
              </span>
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
