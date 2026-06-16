import { GraphModel } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runPrim(graph: GraphModel, startId: string): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const inMST = new Set<string>();
  const mstEdges: string[] = [];
  const mstNodes: string[] = [];

  // Priority queue: { nodeId, edgeId, weight }
  type PQEntry = { nodeId: string; edgeId: string; weight: number; from: string };
  const pq: PQEntry[] = [];

  const addToPQ = (nodeId: string) => {
    for (const neighbor of adj[nodeId] ?? []) {
      if (!inMST.has(neighbor.nodeId)) {
        pq.push({ nodeId: neighbor.nodeId, edgeId: neighbor.edgeId, weight: neighbor.weight, from: nodeId });
      }
    }
    pq.sort((a, b) => a.weight - b.weight);
  };

  inMST.add(startId);
  mstNodes.push(startId);
  addToPQ(startId);

  steps.push({
    id: `prim-${stepIndex++}`,
    type: "visit-node",
    nodeIds: [startId],
    explanation: `Start Prim's from node ${startId}. Add all its edges to priority queue.`,
    dataStructure: {
      label: "Priority Queue",
      values: pq.map((e) => `${e.from}→${e.nodeId}(${e.weight})`),
    },
    highlightedLine: 0,
  });

  while (pq.length > 0 && inMST.size < graph.nodes.length) {
    const best = pq.shift()!;

    steps.push({
      id: `prim-${stepIndex++}`,
      type: "inspect-edge",
      nodeIds: [best.from, best.nodeId],
      edgeIds: [best.edgeId],
      explanation: `Consider cheapest edge ${best.from} → ${best.nodeId} (weight ${best.weight}).`,
      dataStructure: {
        label: "Priority Queue",
        values: pq.map((e) => `${e.from}→${e.nodeId}(${e.weight})`),
      },
      highlightedLine: 2,
    });

    if (inMST.has(best.nodeId)) {
      steps.push({
        id: `prim-${stepIndex++}`,
        type: "update-structure",
        nodeIds: [best.nodeId],
        edgeIds: [best.edgeId],
        explanation: `Node ${best.nodeId} already in MST. Skip.`,
        dataStructure: {
          label: "Priority Queue",
          values: pq.map((e) => `${e.from}→${e.nodeId}(${e.weight})`),
        },
        highlightedLine: 3,
      });
      continue;
    }

    inMST.add(best.nodeId);
    mstEdges.push(best.edgeId);
    mstNodes.push(best.nodeId);

    steps.push({
      id: `prim-${stepIndex++}`,
      type: "finalize-edge",
      nodeIds: [best.from, best.nodeId],
      edgeIds: [best.edgeId],
      explanation: `Add edge ${best.from} — ${best.nodeId} (weight ${best.weight}) to MST. MST now has ${mstEdges.length} edge(s).`,
      dataStructure: {
        label: "MST Edges",
        values: mstEdges.map((eid) => {
          const e = graph.edges.find((x) => x.id === eid);
          return e ? `${e.source}-${e.target}(${e.weight})` : eid;
        }),
      },
      highlightedLine: 4,
    });

    addToPQ(best.nodeId);

    steps.push({
      id: `prim-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [best.nodeId],
      explanation: `Expand ${best.nodeId}: Add its edges to priority queue.`,
      dataStructure: {
        label: "Priority Queue",
        values: pq.map((e) => `${e.from}→${e.nodeId}(${e.weight})`),
      },
      highlightedLine: 5,
    });
  }

  const totalWeight = mstEdges.reduce((sum, eid) => {
    const edge = graph.edges.find((e) => e.id === eid);
    return sum + (edge?.weight ?? 0);
  }, 0);

  steps.push({
    id: `prim-${stepIndex++}`,
    type: "complete",
    nodeIds: mstNodes,
    edgeIds: mstEdges,
    explanation: `Prim's complete. MST includes ${mstEdges.length} edges with total weight ${totalWeight}.`,
    highlightedLine: 6,
  });

  return steps;
}
