import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runDFS(graph: GraphModel, startId: string): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  const visited = new Set<string>();
  const callStack: string[] = [];
  let stepIndex = 0;

  function dfsVisit(nodeId: string, fromEdgeId?: string) {
    visited.add(nodeId);
    callStack.push(nodeId);

    steps.push({
      id: `dfs-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [nodeId],
      edgeIds: fromEdgeId ? [fromEdgeId] : [],
      explanation: `Visit node ${nodeId}. Push onto call stack.`,
      dataStructure: { label: "Call Stack", values: [...callStack] },
      highlightedLine: 1,
    });

    const neighbors = adj[nodeId] ?? [];
    for (const neighbor of neighbors) {
      steps.push({
        id: `dfs-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [nodeId, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `From ${nodeId}, inspect edge to ${neighbor.nodeId}.`,
        dataStructure: { label: "Call Stack", values: [...callStack] },
        highlightedLine: 2,
      });

      if (!visited.has(neighbor.nodeId)) {
        dfsVisit(neighbor.nodeId, neighbor.edgeId);
      } else {
        steps.push({
          id: `dfs-${stepIndex++}`,
          type: "update-structure",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Node ${neighbor.nodeId} already visited. Skip.`,
          dataStructure: { label: "Call Stack", values: [...callStack] },
          highlightedLine: 3,
        });
      }
    }

    callStack.pop();

    steps.push({
      id: `dfs-${stepIndex++}`,
      type: "backtrack",
      nodeIds: [nodeId],
      explanation: `Backtrack from ${nodeId}. Pop from call stack.`,
      dataStructure: { label: "Call Stack", values: [...callStack] },
      highlightedLine: 4,
    });

    steps.push({
      id: `dfs-${stepIndex++}`,
      type: "finalize-node",
      nodeIds: [nodeId],
      explanation: `Node ${nodeId} fully explored.`,
      dataStructure: { label: "Call Stack", values: [...callStack] },
      highlightedLine: 5,
    });
  }

  steps.push({
    id: `dfs-${stepIndex++}`,
    type: "update-structure",
    nodeIds: [startId],
    explanation: `Start DFS from node ${startId}.`,
    dataStructure: { label: "Call Stack", values: [] },
    highlightedLine: 0,
  });

  dfsVisit(startId);

  // Visit any unvisited nodes (disconnected components)
  for (const node of graph.nodes) {
    if (!visited.has(node.id)) {
      dfsVisit(node.id);
    }
  }

  steps.push({
    id: `dfs-${stepIndex++}`,
    type: "complete",
    explanation: `DFS complete. Visited ${visited.size} node(s).`,
    dataStructure: { label: "Call Stack", values: [] },
    highlightedLine: 6,
  });

  return steps;
}
