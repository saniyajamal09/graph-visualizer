import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runCycleDetection(graph: GraphModel): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const visited = new Set<string>();
  const recStack = new Set<string>(); // for directed graphs
  const parent: Record<string, string | null> = {}; // for undirected graphs
  let cycleFound = false;
  let cycleNodes: string[] = [];
  let cycleEdges: string[] = [];

  steps.push({
    id: `cycle-${stepIndex++}`,
    type: "update-structure",
    explanation: `Start cycle detection using DFS. Graph is ${graph.directed ? "directed" : "undirected"}.`,
    dataStructure: { label: "Rec Stack", values: [] },
    highlightedLine: 0,
  });

  function dfsDirected(nodeId: string, fromEdgeId?: string): boolean {
    visited.add(nodeId);
    recStack.add(nodeId);

    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [nodeId],
      edgeIds: fromEdgeId ? [fromEdgeId] : [],
      explanation: `Visit ${nodeId}. Add to recursion stack: [${[...recStack].join(", ")}].`,
      dataStructure: { label: "Rec Stack", values: [...recStack] },
      highlightedLine: 1,
    });

    for (const neighbor of adj[nodeId] ?? []) {
      steps.push({
        id: `cycle-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [nodeId, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Inspect edge ${nodeId} → ${neighbor.nodeId}.`,
        dataStructure: { label: "Rec Stack", values: [...recStack] },
        highlightedLine: 2,
      });

      if (!visited.has(neighbor.nodeId)) {
        if (dfsDirected(neighbor.nodeId, neighbor.edgeId)) return true;
      } else if (recStack.has(neighbor.nodeId)) {
        cycleNodes = [...recStack, neighbor.nodeId];
        cycleEdges = [neighbor.edgeId];
        steps.push({
          id: `cycle-${stepIndex++}`,
          type: "error",
          nodeIds: cycleNodes,
          edgeIds: cycleEdges,
          explanation: `Cycle detected! Back edge ${nodeId} → ${neighbor.nodeId} found. Nodes in cycle: [${cycleNodes.join(", ")}].`,
          dataStructure: { label: "Rec Stack", values: [...recStack] },
          highlightedLine: 3,
        });
        return true;
      }
    }

    recStack.delete(nodeId);
    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "backtrack",
      nodeIds: [nodeId],
      explanation: `No cycle through ${nodeId}. Remove from recursion stack.`,
      dataStructure: { label: "Rec Stack", values: [...recStack] },
      highlightedLine: 4,
    });
    return false;
  }

  function dfsUndirected(nodeId: string, parentId: string | null, fromEdgeId?: string): boolean {
    visited.add(nodeId);
    parent[nodeId] = parentId;

    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [nodeId],
      edgeIds: fromEdgeId ? [fromEdgeId] : [],
      explanation: `Visit ${nodeId}. Parent: ${parentId ?? "none"}.`,
      dataStructure: { label: "Visited", values: [...visited] },
      highlightedLine: 1,
    });

    for (const neighbor of adj[nodeId] ?? []) {
      steps.push({
        id: `cycle-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [nodeId, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Inspect edge ${nodeId} — ${neighbor.nodeId}.`,
        dataStructure: { label: "Visited", values: [...visited] },
        highlightedLine: 2,
      });

      if (!visited.has(neighbor.nodeId)) {
        if (dfsUndirected(neighbor.nodeId, nodeId, neighbor.edgeId)) return true;
      } else if (neighbor.nodeId !== parentId) {
        cycleNodes = [nodeId, neighbor.nodeId];
        cycleEdges = [neighbor.edgeId];
        steps.push({
          id: `cycle-${stepIndex++}`,
          type: "error",
          nodeIds: cycleNodes,
          edgeIds: cycleEdges,
          explanation: `Cycle detected! Back edge ${nodeId} — ${neighbor.nodeId}. Not the parent, so this forms a cycle.`,
          dataStructure: { label: "Visited", values: [...visited] },
          highlightedLine: 3,
        });
        return true;
      }
    }

    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "backtrack",
      nodeIds: [nodeId],
      explanation: `Backtrack from ${nodeId}. No cycle here.`,
      dataStructure: { label: "Visited", values: [...visited] },
      highlightedLine: 4,
    });
    return false;
  }

  for (const node of graph.nodes) {
    if (!visited.has(node.id)) {
      if (graph.directed) {
        cycleFound = dfsDirected(node.id);
      } else {
        cycleFound = dfsUndirected(node.id, null);
      }
      if (cycleFound) break;
    }
  }

  if (!cycleFound) {
    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "complete",
      explanation: `No cycle found. The graph is acyclic.`,
      highlightedLine: 5,
    });
  } else {
    steps.push({
      id: `cycle-${stepIndex++}`,
      type: "complete",
      nodeIds: cycleNodes,
      edgeIds: cycleEdges,
      explanation: `Cycle detection complete. A cycle was found.`,
      highlightedLine: 5,
    });
  }

  return steps;
}
