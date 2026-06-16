"use client";

import { useGraphStore } from "@/lib/store/graphStore";
import { generateRandomGraph, SAMPLE_GRAPHS } from "@/lib/graph/randomGraph";

export default function GraphSettings() {
  const {
    graph,
    setDirected,
    setWeighted,
    resetGraph,
    setGraph,
    reset,
  } = useGraphStore();

  const handleRandom = () => {
    const g = generateRandomGraph(7, graph.directed, graph.weighted);
    setGraph(g);
    reset();
  };

  const loadPreset = (key: keyof typeof SAMPLE_GRAPHS) => {
    setGraph(SAMPLE_GRAPHS[key]);
    reset();
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Directed toggle */}
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <div
          onClick={() => setDirected(!graph.directed)}
          className={`relative w-10 h-5 rounded-full transition-colors ${
            graph.directed ? "bg-blue-600" : "bg-slate-600"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
              graph.directed ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </div>
        <span className="text-xs text-slate-300 font-medium">Directed</span>
      </label>

      {/* Weighted toggle */}
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <div
          onClick={() => setWeighted(!graph.weighted)}
          className={`relative w-10 h-5 rounded-full transition-colors ${
            graph.weighted ? "bg-blue-600" : "bg-slate-600"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
              graph.weighted ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </div>
        <span className="text-xs text-slate-300 font-medium">Weighted</span>
      </label>

      {/* Divider */}
      <div className="w-px h-6 bg-slate-700" />

      {/* Presets */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400">Preset:</span>
        <button
          onClick={() => loadPreset("default")}
          className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition-colors"
        >
          Undirected
        </button>
        <button
          onClick={() => loadPreset("dag")}
          className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition-colors"
        >
          DAG
        </button>
        <button
          onClick={() => loadPreset("directed")}
          className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition-colors"
        >
          Directed
        </button>
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-slate-700" />

      {/* Random */}
      <button
        onClick={handleRandom}
        className="text-xs bg-purple-700 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
      >
        🎲 Random
      </button>

      {/* Reset */}
      <button
        onClick={() => { resetGraph(); reset(); }}
        className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors"
      >
        ↺ Reset
      </button>

      {/* Node/edge count */}
      <span className="text-xs text-slate-500 ml-auto">
        {graph.nodes.length}V · {graph.edges.length}E
      </span>
    </div>
  );
}
