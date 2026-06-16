import { GraphModel } from "./types";
import { buildAdjacencyList } from "./adjacency";

export type ValidationResult = { valid: boolean; message?: string };

export function validateBFS(graph: GraphModel, startId: string): ValidationResult {
  if (!graph.nodes.find((n) => n.id === startId)) {
    return { valid: false, message: "Start node not found in graph." };
  }
  if (graph.nodes.length === 0) {
    return { valid: false, message: "Graph has no nodes." };
  }
  return { valid: true };
}

export function validateDFS(graph: GraphModel, startId: string): ValidationResult {
  return validateBFS(graph, startId);
}

export function validateDijkstra(graph: GraphModel, startId: string): ValidationResult {
  const base = validateBFS(graph, startId);
  if (!base.valid) return base;
  for (const edge of graph.edges) {
    if (edge.weight < 0) {
      return {
        valid: false,
        message: "Dijkstra requires non-negative edge weights.",
      };
    }
  }
  return { valid: true };
}

export function validateAStar(
  graph: GraphModel,
  startId: string,
  targetId: string
): ValidationResult {
  const base = validateDijkstra(graph, startId);
  if (!base.valid) return base;
  if (!graph.nodes.find((n) => n.id === targetId)) {
    return { valid: false, message: "Target node not found in graph." };
  }
  return { valid: true };
}

export function validateTopologicalSort(graph: GraphModel): ValidationResult {
  if (!graph.directed) {
    return { valid: false, message: "Topological sort requires a directed graph." };
  }
  return { valid: true };
}

export function validateMST(graph: GraphModel): ValidationResult {
  if (graph.directed) {
    return { valid: false, message: "MST algorithms require an undirected graph." };
  }
  if (graph.nodes.length === 0) {
    return { valid: false, message: "Graph has no nodes." };
  }
  return { valid: true };
}

export function validatePrim(graph: GraphModel, startId: string): ValidationResult {
  const base = validateMST(graph);
  if (!base.valid) return base;
  const base2 = validateBFS(graph, startId);
  if (!base2.valid) return base2;
  // Check connectivity
  const adj = buildAdjacencyList(graph);
  const visited = new Set<string>();
  const queue = [startId];
  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);
    for (const neighbor of adj[current]) {
      if (!visited.has(neighbor.nodeId)) {
        queue.push(neighbor.nodeId);
      }
    }
  }
  if (visited.size !== graph.nodes.length) {
    return { valid: false, message: "Prim's algorithm requires a connected graph." };
  }
  return { valid: true };
}
