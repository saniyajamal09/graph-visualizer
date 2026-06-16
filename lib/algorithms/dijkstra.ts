import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runDijkstra(
  graph: GraphModel,
  startId: string,
  targetId?: string
): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const dist: Record<string, number> = {};
  const parents: Record<string, string | null> = {};
  const visited = new Set<string>();

  for (const node of graph.nodes) {
    dist[node.id] = Infinity;
    parents[node.id] = null;
  }
  dist[startId] = 0;

  // Min-priority queue (simple array for clarity)
  const pq: { nodeId: string; priority: number }[] = [
    { nodeId: startId, priority: 0 },
  ];

  steps.push({
    id: `dijk-${stepIndex++}`,
    type: "visit-node",
    nodeIds: [startId],
    explanation: `Initialize: Set dist[${startId}] = 0. All others = ∞. Add ${startId} to priority queue.`,
    dataStructure: {
      label: "Priority Queue",
      values: pq.map((e) => `${e.nodeId}(${e.priority})`),
    },
    distances: { ...dist },
    parents: { ...parents },
    highlightedLine: 0,
  });

  while (pq.length > 0) {
    // Extract min
    pq.sort((a, b) => a.priority - b.priority);
    const { nodeId: current } = pq.shift()!;

    if (visited.has(current)) continue;
    visited.add(current);

    steps.push({
      id: `dijk-${stepIndex++}`,
      type: "process-node",
      nodeIds: [current],
      explanation: `Extract node ${current} with dist=${dist[current]} from priority queue.`,
      dataStructure: {
        label: "Priority Queue",
        values: pq.map((e) => `${e.nodeId}(${e.priority})`),
      },
      distances: { ...dist },
      parents: { ...parents },
      highlightedLine: 2,
    });

    if (current === targetId) {
      // Reconstruct path
      const path: string[] = [];
      const pathEdges: string[] = [];
      let node: string | null = current;
      while (node !== null) {
        path.unshift(node);
        const p: string | null = parents[node];
        if (p) {
          const edgeId =
            graph.edges.find(
              (e) =>
                (e.source === p && e.target === node) ||
                (!graph.directed && e.source === node && e.target === p)
            )?.id ?? "";
          pathEdges.unshift(edgeId);
        }
        node = p;
      }
      steps.push({
        id: `dijk-${stepIndex++}`,
        type: "complete",
        nodeIds: path,
        edgeIds: pathEdges,
        explanation: `Target ${targetId} reached! Shortest path: ${path.join(" → ")} with distance ${dist[targetId]}.`,
        distances: { ...dist },
        parents: { ...parents },
        highlightedLine: 8,
      });
      return steps;
    }

    const neighbors = adj[current] ?? [];
    for (const neighbor of neighbors) {
      if (visited.has(neighbor.nodeId)) continue;

      const newDist = dist[current] + neighbor.weight;

      steps.push({
        id: `dijk-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [current, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Check edge ${current} → ${neighbor.nodeId} (weight ${neighbor.weight}). Current dist[${neighbor.nodeId}] = ${dist[neighbor.nodeId] === Infinity ? "∞" : dist[neighbor.nodeId]}.`,
        dataStructure: {
          label: "Priority Queue",
          values: pq.map((e) => `${e.nodeId}(${e.priority})`),
        },
        distances: { ...dist },
        parents: { ...parents },
        highlightedLine: 4,
      });

      if (newDist < dist[neighbor.nodeId]) {
        dist[neighbor.nodeId] = newDist;
        parents[neighbor.nodeId] = current;
        pq.push({ nodeId: neighbor.nodeId, priority: newDist });

        steps.push({
          id: `dijk-${stepIndex++}`,
          type: "relax-edge",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Relax: dist[${neighbor.nodeId}] updated to ${newDist} via ${current}.`,
          dataStructure: {
            label: "Priority Queue",
            values: pq.map((e) => `${e.nodeId}(${e.priority})`),
          },
          distances: { ...dist },
          parents: { ...parents },
          highlightedLine: 5,
        });
      } else {
        steps.push({
          id: `dijk-${stepIndex++}`,
          type: "update-structure",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `No improvement: ${newDist} ≥ dist[${neighbor.nodeId}] = ${dist[neighbor.nodeId]}.`,
          distances: { ...dist },
          parents: { ...parents },
          highlightedLine: 6,
        });
      }
    }

    steps.push({
      id: `dijk-${stepIndex++}`,
      type: "finalize-node",
      nodeIds: [current],
      explanation: `Node ${current} finalized with shortest distance ${dist[current]}.`,
      distances: { ...dist },
      parents: { ...parents },
      highlightedLine: 7,
    });
  }

  // If target was specified but not reached
  if (targetId && !visited.has(targetId)) {
    steps.push({
      id: `dijk-${stepIndex++}`,
      type: "complete",
      explanation: `No path found from ${startId} to ${targetId}.`,
      distances: { ...dist },
      parents: { ...parents },
      highlightedLine: 9,
    });
  } else {
    steps.push({
      id: `dijk-${stepIndex++}`,
      type: "complete",
      explanation: `Dijkstra complete. All reachable nodes processed.`,
      distances: { ...dist },
      parents: { ...parents },
      highlightedLine: 9,
    });
  }

  return steps;
}
