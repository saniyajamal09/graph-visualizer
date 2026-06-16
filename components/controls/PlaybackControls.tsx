"use client";

import { useEffect, useRef } from "react";
import { useGraphStore } from "@/lib/store/graphStore";
import { runBFS } from "@/lib/algorithms/bfs";
import { runDFS } from "@/lib/algorithms/dfs";
import { runDijkstra } from "@/lib/algorithms/dijkstra";
import { runAStar } from "@/lib/algorithms/astar";
import { runTopologicalSort } from "@/lib/algorithms/topologicalSort";
import { runCycleDetection } from "@/lib/algorithms/cycleDetection";
import { runPrim } from "@/lib/algorithms/prim";
import { runKruskal } from "@/lib/algorithms/kruskal";
import { runKosaraju } from "@/lib/algorithms/kosaraju";
import {
  validateBFS,
  validateDFS,
  validateDijkstra,
  validateAStar,
  validateTopologicalSort,
  validateMST,
  validatePrim,
} from "@/lib/graph/validation";

export default function PlaybackControls() {
  const {
    graph,
    selectedAlgorithm,
    startNodeId,
    targetNodeId,
    steps,
    currentStepIndex,
    playbackState,
    speed,
    setSteps,
    setCurrentStepIndex,
    setPlaybackState,
    setSpeed,
    setAlgorithmError,
    algorithmError,
    play,
    pause,
    next,
    prev,
    reset,
  } = useGraphStore();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const runAlgorithm = () => {
    setAlgorithmError(null);
    let newSteps;

    try {
      switch (selectedAlgorithm) {
        case "bfs": {
          const v = validateBFS(graph, startNodeId);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runBFS(graph, startNodeId);
          break;
        }
        case "dfs": {
          const v = validateDFS(graph, startNodeId);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runDFS(graph, startNodeId);
          break;
        }
        case "dijkstra": {
          const v = validateDijkstra(graph, startNodeId);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runDijkstra(graph, startNodeId, targetNodeId || undefined);
          break;
        }
        case "astar": {
          const v = validateAStar(graph, startNodeId, targetNodeId);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runAStar(graph, startNodeId, targetNodeId);
          break;
        }
        case "topologicalSort": {
          const v = validateTopologicalSort(graph);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runTopologicalSort(graph);
          break;
        }
        case "cycleDetection": {
          newSteps = runCycleDetection(graph);
          break;
        }
        case "prim": {
          const v = validatePrim(graph, startNodeId);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runPrim(graph, startNodeId);
          break;
        }
        case "kruskal": {
          const v = validateMST(graph);
          if (!v.valid) { setAlgorithmError(v.message!); return; }
          newSteps = runKruskal(graph);
          break;
        }
        case "kosaraju": {
          if (!graph.directed) {
            setAlgorithmError("Kosaraju's SCC requires a directed graph.");
            return;
          }
          newSteps = runKosaraju(graph);
          break;
        }
        default:
          return;
      }

      setSteps(newSteps);
      setCurrentStepIndex(0);
      setPlaybackState("paused");
    } catch (err) {
      setAlgorithmError(String(err));
    }
  };

  // Auto-advance when playing
  useEffect(() => {
    if (playbackState === "playing") {
      timerRef.current = setInterval(() => {
        const { currentStepIndex: idx, steps: s } = useGraphStore.getState();
        if (idx < s.length - 1) {
          useGraphStore.getState().setCurrentStepIndex(idx + 1);
        } else {
          useGraphStore.getState().setPlaybackState("complete");
          if (timerRef.current) clearInterval(timerRef.current);
        }
      }, speed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playbackState, speed]);

  const hasSteps = steps.length > 0;
  const isIdle = playbackState === "idle";
  const isPlaying = playbackState === "playing";
  const isComplete = playbackState === "complete";

  const progressPercent =
    hasSteps ? ((currentStepIndex + 1) / steps.length) * 100 : 0;

  return (
    <div className="flex flex-col gap-2">
      {/* Error banner */}
      {algorithmError && (
        <div className="bg-red-900/40 border border-red-500/50 text-red-300 text-xs px-3 py-2 rounded-lg">
          ⚠ {algorithmError}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {/* Run button */}
        {isIdle ? (
          <button
            onClick={runAlgorithm}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
          >
            ▶ Run
          </button>
        ) : (
          <>
            {/* Prev */}
            <button
              onClick={prev}
              disabled={currentStepIndex <= 0}
              className="bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
              title="Previous step"
            >
              ⏮
            </button>

            {/* Play / Pause */}
            {isPlaying ? (
              <button
                onClick={pause}
                className="bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
              >
                ⏸ Pause
              </button>
            ) : (
              <button
                onClick={play}
                disabled={isComplete && currentStepIndex >= steps.length - 1}
                className="bg-green-600 hover:bg-green-500 disabled:opacity-30 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
              >
                ▶ Play
              </button>
            )}

            {/* Next */}
            <button
              onClick={next}
              disabled={currentStepIndex >= steps.length - 1}
              className="bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
              title="Next step"
            >
              ⏭
            </button>

            {/* Reset */}
            <button
              onClick={reset}
              className="bg-slate-700 hover:bg-slate-600 text-white text-sm px-3 py-1.5 rounded-lg transition-colors"
              title="Reset"
            >
              ↺
            </button>
          </>
        )}

        {/* Step counter */}
        {hasSteps && (
          <span className="text-xs text-slate-400 ml-2 font-mono">
            Step {currentStepIndex + 1} / {steps.length}
          </span>
        )}

        {/* Speed control */}
        <div className="flex items-center gap-2 ml-auto">
          <label className="text-xs text-slate-400">Speed</label>
          <input
            type="range"
            min={100}
            max={2000}
            step={100}
            value={2100 - speed}
            onChange={(e) => setSpeed(2100 - Number(e.target.value))}
            className="w-20 accent-blue-500"
            title={`${Math.round(1000 / speed * 10) / 10} steps/sec`}
          />
          <span className="text-xs text-slate-400 font-mono w-12">
            {speed >= 1000
              ? `${(speed / 1000).toFixed(1)}s`
              : `${speed}ms`}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      {hasSteps && (
        <div className="w-full bg-slate-800 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}
    </div>
  );
}
