import { GraphModel } from "../graph/types";
import { buildAdjacencyList, buildReverseAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

export function runKosaraju(graph: GraphModel): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const radj = buildReverseAdjacencyList(graph);
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const visited = new Set<string>();
  const finishOrder: string[] = [];

  steps.push({
    id: `kos-${stepIndex++}`,
    type: "update-structure",
    explanation: `Kosaraju's SCC: Phase 1 — Run DFS on original graph and record finish order.`,
    dataStructure: { label: "Finish Order", values: [] },
    highlightedLine: 0,
  });

  // Phase 1: DFS on original graph
  function dfs1(nodeId: string) {
    visited.add(nodeId);
    steps.push({
      id: `kos-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [nodeId],
      explanation: `Phase 1: Visit node ${nodeId}.`,
      dataStructure: { label: "Finish Order", values: [...finishOrder] },
      highlightedLine: 1,
    });

    for (const neighbor of adj[nodeId] ?? []) {
      if (!visited.has(neighbor.nodeId)) {
        steps.push({
          id: `kos-${stepIndex++}`,
          type: "inspect-edge",
          nodeIds: [nodeId, neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Phase 1: Follow edge ${nodeId} → ${neighbor.nodeId}.`,
          highlightedLine: 2,
        });
        dfs1(neighbor.nodeId);
      }
    }

    finishOrder.push(nodeId);
    steps.push({
      id: `kos-${stepIndex++}`,
      type: "finalize-node",
      nodeIds: [nodeId],
      explanation: `Phase 1: ${nodeId} finished. Finish order so far: [${finishOrder.join(", ")}].`,
      dataStructure: { label: "Finish Order", values: [...finishOrder] },
      highlightedLine: 3,
    });
  }

  for (const node of graph.nodes) {
    if (!visited.has(node.id)) {
      dfs1(node.id);
    }
  }

  // Phase 2: DFS on reversed graph in reverse finish order
  steps.push({
    id: `kos-${stepIndex++}`,
    type: "update-structure",
    explanation: `Phase 2 — Run DFS on reversed graph in reverse finish order: [${[...finishOrder].reverse().join(", ")}].`,
    dataStructure: {
      label: "Finish Order (reversed)",
      values: [...finishOrder].reverse(),
    },
    highlightedLine: 4,
  });

  const visited2 = new Set<string>();
  const components: string[][] = [];

  function dfs2(nodeId: string, component: string[]) {
    visited2.add(nodeId);
    component.push(nodeId);
    steps.push({
      id: `kos-${stepIndex++}`,
      type: "visit-node",
      nodeIds: [nodeId],
      explanation: `Phase 2: Assign ${nodeId} to SCC #${components.length + 1}.`,
      dataStructure: {
        label: `SCC #${components.length + 1}`,
        values: [...component],
      },
      highlightedLine: 5,
    });

    for (const neighbor of radj[nodeId] ?? []) {
      if (!visited2.has(neighbor.nodeId)) {
        steps.push({
          id: `kos-${stepIndex++}`,
          type: "inspect-edge",
          nodeIds: [nodeId, neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Phase 2: Follow reversed edge ${nodeId} → ${neighbor.nodeId}.`,
          highlightedLine: 6,
        });
        dfs2(neighbor.nodeId, component);
      }
    }
  }

  for (let i = finishOrder.length - 1; i >= 0; i--) {
    const nodeId = finishOrder[i];
    if (!visited2.has(nodeId)) {
      const component: string[] = [];
      dfs2(nodeId, component);
      components.push(component);
    }
  }

  steps.push({
    id: `kos-${stepIndex++}`,
    type: "complete",
    components,
    nodeIds: graph.nodes.map((n) => n.id),
    explanation: `Kosaraju's complete. Found ${components.length} Strongly Connected Component(s): ${components.map((c, i) => `SCC${i + 1}=[${c.join(",")}]`).join(", ")}.`,
    highlightedLine: 7,
  });

  return steps;
}
