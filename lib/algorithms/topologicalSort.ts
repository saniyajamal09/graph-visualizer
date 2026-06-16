import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runTopologicalSort(graph: GraphModel): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const inDegree: Record<string, number> = {};
  for (const node of graph.nodes) {
    inDegree[node.id] = 0;
  }
  for (const edge of graph.edges) {
    inDegree[edge.target]++;
  }

  const queue = graph.nodes
    .filter((n) => inDegree[n.id] === 0)
    .map((n) => n.id);
  const result: string[] = [];

  const inDegreeStr = () =>
    graph.nodes.map((n) => `${n.id}:${inDegree[n.id]}`).join(", ");

  steps.push({
    id: `topo-${stepIndex++}`,
    type: "update-structure",
    nodeIds: queue,
    explanation: `Initialize in-degrees. Queue starts with zero in-degree nodes: [${queue.join(", ")}].`,
    dataStructure: { label: "In-Degree", values: [inDegreeStr()] },
    highlightedLine: 0,
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    result.push(current);

    steps.push({
      id: `topo-${stepIndex++}`,
      type: "process-node",
      nodeIds: [current],
      explanation: `Process node ${current}. Add to topological order: [${result.join(", ")}].`,
      dataStructure: {
        label: "Queue",
        values: [...queue],
      },
      highlightedLine: 2,
    });

    for (const neighbor of adj[current] ?? []) {
      inDegree[neighbor.nodeId]--;

      steps.push({
        id: `topo-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [current, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Decrement in-degree of ${neighbor.nodeId} to ${inDegree[neighbor.nodeId]}.`,
        dataStructure: { label: "In-Degree", values: [inDegreeStr()] },
        highlightedLine: 3,
      });

      if (inDegree[neighbor.nodeId] === 0) {
        queue.push(neighbor.nodeId);
        steps.push({
          id: `topo-${stepIndex++}`,
          type: "visit-node",
          nodeIds: [neighbor.nodeId],
          explanation: `${neighbor.nodeId} now has in-degree 0. Add to queue.`,
          dataStructure: { label: "Queue", values: [...queue] },
          highlightedLine: 4,
        });
      }
    }

    steps.push({
      id: `topo-${stepIndex++}`,
      type: "finalize-node",
      nodeIds: [current],
      explanation: `Node ${current} placed in order position ${result.length}.`,
      dataStructure: { label: "Order", values: [...result] },
      highlightedLine: 5,
    });
  }

  if (result.length !== graph.nodes.length) {
    steps.push({
      id: `topo-${stepIndex++}`,
      type: "error",
      nodeIds: graph.nodes
        .filter((n) => !result.includes(n.id))
        .map((n) => n.id),
      explanation: `Cycle detected! Nodes not processed: [${graph.nodes.filter((n) => !result.includes(n.id)).map((n) => n.id).join(", ")}]. Topological sort is only valid for DAGs.`,
      highlightedLine: 6,
    });
  } else {
    steps.push({
      id: `topo-${stepIndex++}`,
      type: "complete",
      nodeIds: result,
      explanation: `Topological sort complete. Order: ${result.join(" → ")}.`,
      dataStructure: { label: "Order", values: result },
      highlightedLine: 7,
    });
  }

  return steps;
}
