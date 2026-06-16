import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runBFS(graph: GraphModel, startId: string): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  const visited = new Set<string>();
  const queue: string[] = [startId];
  visited.add(startId);
  let stepIndex = 0;

  steps.push({
    id: `bfs-${stepIndex++}`,
    type: "visit-node",
    nodeIds: [startId],
    explanation: `Start BFS from node ${startId}. Add it to the queue.`,
    dataStructure: { label: "Queue", values: [startId] },
    highlightedLine: 0,
  });

  while (queue.length > 0) {
    const current = queue.shift()!;

    steps.push({
      id: `bfs-${stepIndex++}`,
      type: "process-node",
      nodeIds: [current],
      explanation: `Dequeue node ${current} and process it.`,
      dataStructure: { label: "Queue", values: [...queue] },
      highlightedLine: 2,
    });

    const neighbors = adj[current] ?? [];
    for (const neighbor of neighbors) {
      steps.push({
        id: `bfs-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [current, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Inspect edge ${current} → ${neighbor.nodeId}.`,
        dataStructure: { label: "Queue", values: [...queue] },
        highlightedLine: 3,
      });

      if (!visited.has(neighbor.nodeId)) {
        visited.add(neighbor.nodeId);
        queue.push(neighbor.nodeId);

        steps.push({
          id: `bfs-${stepIndex++}`,
          type: "visit-node",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Node ${neighbor.nodeId} not yet visited. Add to queue.`,
          dataStructure: { label: "Queue", values: [...queue] },
          highlightedLine: 4,
        });
      } else {
        steps.push({
          id: `bfs-${stepIndex++}`,
          type: "update-structure",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Node ${neighbor.nodeId} already visited. Skip.`,
          dataStructure: { label: "Queue", values: [...queue] },
          highlightedLine: 5,
        });
      }
    }

    steps.push({
      id: `bfs-${stepIndex++}`,
      type: "finalize-node",
      nodeIds: [current],
      explanation: `Node ${current} fully processed.`,
      dataStructure: { label: "Queue", values: [...queue] },
      highlightedLine: 6,
    });
  }

  steps.push({
    id: `bfs-${stepIndex++}`,
    type: "complete",
    explanation: `BFS complete. Visited ${visited.size} node(s).`,
    dataStructure: { label: "Queue", values: [] },
    highlightedLine: 7,
  });

  return steps;
}
