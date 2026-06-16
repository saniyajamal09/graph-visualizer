"use client";

import { create } from "zustand";
import { GraphModel, GraphNode, GraphEdge } from "../graph/types";
import { AnimationStep } from "../animation/types";
import { SAMPLE_GRAPHS } from "../graph/randomGraph";

export type AlgorithmKey =
  | "bfs"
  | "dfs"
  | "dijkstra"
  | "astar"
  | "topologicalSort"
  | "cycleDetection"
  | "prim"
  | "kruskal"
  | "kosaraju";

export type PlaybackState = "idle" | "playing" | "paused" | "complete";

export interface GraphStore {
  // Graph
  graph: GraphModel;
  setGraph: (g: GraphModel) => void;
  addNode: (node: GraphNode) => void;
  removeNode: (id: string) => void;
  addEdge: (edge: GraphEdge) => void;
  removeEdge: (id: string) => void;
  updateEdgeWeight: (id: string, weight: number) => void;
  setDirected: (directed: boolean) => void;
  setWeighted: (weighted: boolean) => void;
  resetGraph: () => void;

  // Algorithm
  selectedAlgorithm: AlgorithmKey;
  setSelectedAlgorithm: (alg: AlgorithmKey) => void;
  startNodeId: string;
  setStartNodeId: (id: string) => void;
  targetNodeId: string;
  setTargetNodeId: (id: string) => void;

  // Animation
  steps: AnimationStep[];
  setSteps: (steps: AnimationStep[]) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (i: number) => void;
  playbackState: PlaybackState;
  setPlaybackState: (s: PlaybackState) => void;
  speed: number;
  setSpeed: (s: number) => void;

  // Playback helpers
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  reset: () => void;

  // Error
  algorithmError: string | null;
  setAlgorithmError: (msg: string | null) => void;
}

export const useGraphStore = create<GraphStore>((set, get) => ({
  graph: SAMPLE_GRAPHS.default,
  setGraph: (g) => set({ graph: g, steps: [], currentStepIndex: -1, playbackState: "idle" }),
  addNode: (node) =>
    set((s) => ({ graph: { ...s.graph, nodes: [...s.graph.nodes, node] } })),
  removeNode: (id) =>
    set((s) => ({
      graph: {
        ...s.graph,
        nodes: s.graph.nodes.filter((n) => n.id !== id),
        edges: s.graph.edges.filter((e) => e.source !== id && e.target !== id),
      },
    })),
  addEdge: (edge) =>
    set((s) => ({ graph: { ...s.graph, edges: [...s.graph.edges, edge] } })),
  removeEdge: (id) =>
    set((s) => ({
      graph: { ...s.graph, edges: s.graph.edges.filter((e) => e.id !== id) },
    })),
  updateEdgeWeight: (id, weight) =>
    set((s) => ({
      graph: {
        ...s.graph,
        edges: s.graph.edges.map((e) => (e.id === id ? { ...e, weight } : e)),
      },
    })),
  setDirected: (directed) =>
    set((s) => ({
      graph: {
        ...s.graph,
        directed,
        edges: s.graph.edges.map((e) => ({ ...e, directed })),
      },
      steps: [],
      currentStepIndex: -1,
      playbackState: "idle",
    })),
  setWeighted: (weighted) =>
    set((s) => ({
      graph: { ...s.graph, weighted },
      steps: [],
      currentStepIndex: -1,
      playbackState: "idle",
    })),
  resetGraph: () =>
    set({
      graph: SAMPLE_GRAPHS.default,
      steps: [],
      currentStepIndex: -1,
      playbackState: "idle",
    }),

  selectedAlgorithm: "bfs",
  setSelectedAlgorithm: (alg) =>
    set({ selectedAlgorithm: alg, steps: [], currentStepIndex: -1, playbackState: "idle", algorithmError: null }),
  startNodeId: "A",
  setStartNodeId: (id) => set({ startNodeId: id, steps: [], currentStepIndex: -1, playbackState: "idle" }),
  targetNodeId: "G",
  setTargetNodeId: (id) => set({ targetNodeId: id, steps: [], currentStepIndex: -1, playbackState: "idle" }),

  steps: [],
  setSteps: (steps) => set({ steps }),
  currentStepIndex: -1,
  setCurrentStepIndex: (i) => set({ currentStepIndex: i }),
  playbackState: "idle",
  setPlaybackState: (s) => set({ playbackState: s }),
  speed: 700,
  setSpeed: (s) => set({ speed: s }),

  play: () => set({ playbackState: "playing" }),
  pause: () => set({ playbackState: "paused" }),
  next: () => {
    const { currentStepIndex, steps } = get();
    const next = Math.min(currentStepIndex + 1, steps.length - 1);
    const isComplete = next === steps.length - 1;
    set({
      currentStepIndex: next,
      playbackState: isComplete ? "complete" : get().playbackState,
    });
  },
  prev: () => {
    const { currentStepIndex } = get();
    set({
      currentStepIndex: Math.max(currentStepIndex - 1, 0),
      playbackState: "paused",
    });
  },
  reset: () =>
    set({ currentStepIndex: -1, playbackState: "idle", steps: [], algorithmError: null }),

  algorithmError: null,
  setAlgorithmError: (msg) => set({ algorithmError: msg }),
}));
