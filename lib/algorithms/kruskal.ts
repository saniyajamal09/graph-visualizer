import { GraphModel } from "../graph/types";
import { AnimationStep } from "../animation/types";
import { DSU } from "./dsu";

export function runKruskal(graph: GraphModel): AnimationStep[] {
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const dsu = new DSU(graph.nodes.map((n) => n.id));

  // Sort edges by weight
  const sortedEdges = [...graph.edges].sort((a, b) => a.weight - b.weight);

  const mstEdges: string[] = [];
  const mstNodes = new Set<string>();

  steps.push({
    id: `kruskal-${stepIndex++}`,
    type: "update-structure",
    explanation: `Kruskal's: Sort all edges by weight. Process: ${sortedEdges.map((e) => `${e.source}-${e.target}(${e.weight})`).join(", ")}.`,
    dataStructure: {
      label: "Sorted Edges",
      values: sortedEdges.map((e) => `${e.source}-${e.target}:${e.weight}`),
    },
    highlightedLine: 0,
  });

  for (const edge of sortedEdges) {
    steps.push({
      id: `kruskal-${stepIndex++}`,
      type: "inspect-edge",
      nodeIds: [edge.source, edge.target],
      edgeIds: [edge.id],
      explanation: `Consider edge ${edge.source} — ${edge.target} (weight ${edge.weight}). Check if they are in the same component.`,
      dataStructure: {
        label: "DSU Parents",
        values: Object.entries(dsu.parent).map(([k, v]) => `${k}→${v}`),
      },
      highlightedLine: 2,
    });

    if (!dsu.connected(edge.source, edge.target)) {
      dsu.union(edge.source, edge.target);
      mstEdges.push(edge.id);
      mstNodes.add(edge.source);
      mstNodes.add(edge.target);

      steps.push({
        id: `kruskal-${stepIndex++}`,
        type: "finalize-edge",
        nodeIds: [edge.source, edge.target],
        edgeIds: [edge.id],
        explanation: `Accept edge ${edge.source} — ${edge.target}. Merges two different components. MST edges: ${mstEdges.length}.`,
        dataStructure: {
          label: "DSU Parents",
          values: Object.entries(dsu.parent).map(([k, v]) => `${k}→${v}`),
        },
        highlightedLine: 3,
      });
    } else {
      steps.push({
        id: `kruskal-${stepIndex++}`,
        type: "update-structure",
        nodeIds: [edge.source, edge.target],
        edgeIds: [edge.id],
        explanation: `Reject edge ${edge.source} — ${edge.target}. Would create a cycle (already connected).`,
        dataStructure: {
          label: "DSU Parents",
          values: Object.entries(dsu.parent).map(([k, v]) => `${k}→${v}`),
        },
        highlightedLine: 4,
      });
    }

    if (mstEdges.length === graph.nodes.length - 1) break;
  }

  const totalWeight = mstEdges.reduce((sum, eid) => {
    const edge = graph.edges.find((e) => e.id === eid);
    return sum + (edge?.weight ?? 0);
  }, 0);

  steps.push({
    id: `kruskal-${stepIndex++}`,
    type: "complete",
    nodeIds: [...mstNodes],
    edgeIds: mstEdges,
    explanation: `Kruskal's complete. MST has ${mstEdges.length} edges with total weight ${totalWeight}.`,
    highlightedLine: 5,
  });

  return steps;
}
