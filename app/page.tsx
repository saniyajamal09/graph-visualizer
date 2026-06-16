"use client";

import dynamic from "next/dynamic";
import AlgorithmSelector from "@/components/controls/AlgorithmSelector";
import PlaybackControls from "@/components/controls/PlaybackControls";
import GraphSettings from "@/components/controls/GraphSettings";
import PseudocodePanel from "@/components/panels/PseudocodePanel";
import StepExplanationPanel from "@/components/panels/StepExplanationPanel";
import DataStructurePanel from "@/components/panels/DataStructurePanel";
import ComplexityPanel from "@/components/panels/ComplexityPanel";

// ReactFlow must be client-only (no SSR)
const GraphCanvas = dynamic(() => import("@/components/graph/GraphCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-slate-500 text-sm">
      Loading graph canvas...
    </div>
  ),
});

export default function HomePage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0f1117]">
      {/* Top toolbar */}
      <header className="flex-shrink-0 bg-slate-900 border-b border-slate-700/50 px-4 py-3 space-y-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-sm font-bold">
              G
            </div>
            <span className="font-bold text-slate-200 text-sm">
              Graph Visualizer
            </span>
          </div>
          <div className="w-px h-5 bg-slate-700 mx-1" />
          <GraphSettings />
        </div>
        <AlgorithmSelector />
        <PlaybackControls />
      </header>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Graph canvas */}
        <div className="flex-1 overflow-hidden">
          <GraphCanvas />
        </div>

        {/* Right panel */}
        <aside className="w-72 flex-shrink-0 bg-slate-900 border-l border-slate-700/50 overflow-y-auto p-3 space-y-3">
          <StepExplanationPanel />
          <DataStructurePanel />
          <PseudocodePanel />
          <ComplexityPanel />

          {/* Legend */}
          <div className="bg-slate-900 rounded-xl border border-slate-700/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-700/50">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Legend
              </span>
            </div>
            <div className="p-3 space-y-1.5">
              {[
                { color: "#1d4ed8", border: "#3b82f6", label: "Start node" },
                { color: "#7c3aed", border: "#a78bfa", label: "Target node" },
                { color: "#d97706", border: "#fbbf24", label: "Processing" },
                { color: "#0369a1", border: "#38bdf8", label: "Visited" },
                { color: "#15803d", border: "#4ade80", label: "Finalized" },
                { color: "#b91c1c", border: "#f87171", label: "Cycle / Error" },
              ].map(({ color, border, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ background: color, border: `2px solid ${border}` }}
                  />
                  <span className="text-xs text-slate-400">{label}</span>
                </div>
              ))}
              <div className="mt-2 pt-2 border-t border-slate-700/50 space-y-1.5">
                {[
                  { color: "#f59e0b", label: "Inspecting edge" },
                  { color: "#3b82f6", label: "Relaxed edge" },
                  { color: "#22c55e", label: "MST / Final path" },
                  { color: "#ef4444", label: "Rejected edge" },
                ].map(({ color, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <div
                      className="w-5 h-0.5 flex-shrink-0 rounded"
                      style={{ background: color }}
                    />
                    <span className="text-xs text-slate-400">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
