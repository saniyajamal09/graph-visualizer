"use client";

import { useGraphStore, AlgorithmKey } from "@/lib/store/graphStore";
import { ALGORITHM_LABELS, COMPLEXITIES } from "@/lib/metadata/complexities";

const ALGORITHMS: AlgorithmKey[] = [
  "bfs",
  "dfs",
  "dijkstra",
  "astar",
  "topologicalSort",
  "cycleDetection",
  "prim",
  "kruskal",
  "kosaraju",
];

export default function AlgorithmSelector() {
  const {
    selectedAlgorithm,
    setSelectedAlgorithm,
    graph,
    startNodeId,
    setStartNodeId,
    targetNodeId,
    setTargetNodeId,
  } = useGraphStore();

  const info = COMPLEXITIES[selectedAlgorithm];
  const nodeIds = graph.nodes.map((n) => n.id);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Algorithm dropdown */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-400 font-medium">Algorithm</label>
        <select
          value={selectedAlgorithm}
          onChange={(e) => setSelectedAlgorithm(e.target.value as AlgorithmKey)}
          className="bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          {ALGORITHMS.map((alg) => (
            <option key={alg} value={alg}>
              {ALGORITHM_LABELS[alg]}
            </option>
          ))}
        </select>
      </div>

      {/* Start node */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-400 font-medium">Start</label>
        <select
          value={startNodeId}
          onChange={(e) => setStartNodeId(e.target.value)}
          className="bg-slate-800 border border-slate-600 text-blue-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          {nodeIds.map((id) => (
            <option key={id} value={id}>
              {id}
            </option>
          ))}
        </select>
      </div>

      {/* Target node (only for dijkstra / a*) */}
      {(selectedAlgorithm === "dijkstra" || selectedAlgorithm === "astar") && (
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-medium">Target</label>
          <select
            value={targetNodeId}
            onChange={(e) => setTargetNodeId(e.target.value)}
            className="bg-slate-800 border border-slate-600 text-purple-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            {nodeIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Complexity badge */}
      <div className="flex items-center gap-2 ml-auto">
        <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
          {info.category}
        </span>
        <span className="text-xs px-2 py-1 rounded bg-slate-800 text-amber-400 border border-slate-700 font-mono">
          T: {info.time}
        </span>
        <span className="text-xs px-2 py-1 rounded bg-slate-800 text-sky-400 border border-slate-700 font-mono">
          S: {info.space}
        </span>
      </div>
    </div>
  );
}
