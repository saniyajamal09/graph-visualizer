import { VisualNodeState, VisualEdgeState } from "./types";

export const NODE_COLORS: Record<VisualNodeState, { bg: string; border: string; text: string }> = {
  default:       { bg: "#1e293b", border: "#475569", text: "#e2e8f0" },
  start:         { bg: "#1d4ed8", border: "#3b82f6", text: "#ffffff" },
  target:        { bg: "#7c3aed", border: "#a78bfa", text: "#ffffff" },
  visiting:      { bg: "#d97706", border: "#fbbf24", text: "#ffffff" },
  processing:    { bg: "#d97706", border: "#fbbf24", text: "#ffffff" },
  visited:       { bg: "#0369a1", border: "#38bdf8", text: "#ffffff" },
  finalized:     { bg: "#15803d", border: "#4ade80", text: "#ffffff" },
  cycle:         { bg: "#b91c1c", border: "#f87171", text: "#ffffff" },
  "component-0": { bg: "#1d4ed8", border: "#3b82f6", text: "#ffffff" },
  "component-1": { bg: "#7c3aed", border: "#a78bfa", text: "#ffffff" },
  "component-2": { bg: "#15803d", border: "#4ade80", text: "#ffffff" },
  "component-3": { bg: "#b45309", border: "#fbbf24", text: "#ffffff" },
  "component-4": { bg: "#0f766e", border: "#34d399", text: "#ffffff" },
};

export const EDGE_COLORS: Record<VisualEdgeState, { stroke: string; strokeWidth: number }> = {
  default:   { stroke: "#475569", strokeWidth: 2 },
  inspecting:{ stroke: "#f59e0b", strokeWidth: 3 },
  relaxed:   { stroke: "#3b82f6", strokeWidth: 3 },
  finalized: { stroke: "#22c55e", strokeWidth: 4 },
  rejected:  { stroke: "#ef4444", strokeWidth: 2 },
  mst:       { stroke: "#22c55e", strokeWidth: 4 },
};
