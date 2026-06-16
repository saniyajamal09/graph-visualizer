import { GraphModel, GraphNode } from "../graph/types";
import { buildAdjacencyList } from "../graph/adjacency";
import { AnimationStep } from "../animation/types";

function euclidean(a: GraphNode, b: GraphNode): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2) / 50;
}

export function runAStar(
  graph: GraphModel,
  startId: string,
  targetId: string
): AnimationStep[] {
  const adj = buildAdjacencyList(graph);
  const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
  const steps: AnimationStep[] = [];
  let stepIndex = 0;

  const gScore: Record<string, number> = {};
  const hScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};
  const parents: Record<string, string | null> = {};

  for (const node of graph.nodes) {
    gScore[node.id] = Infinity;
    hScore[node.id] = euclidean(node, nodeMap[targetId]);
    fScore[node.id] = Infinity;
    parents[node.id] = null;
  }
  gScore[startId] = 0;
  fScore[startId] = hScore[startId];

  const openSet = new Set<string>([startId]);
  const closedSet = new Set<string>();

  const getScores = () =>
    Object.fromEntries(
      graph.nodes.map((n) => [
        n.id,
        {
          g: gScore[n.id] === Infinity ? Infinity : Math.round(gScore[n.id] * 10) / 10,
          h: Math.round(hScore[n.id] * 10) / 10,
          f: fScore[n.id] === Infinity ? Infinity : Math.round(fScore[n.id] * 10) / 10,
        },
      ])
    );

  steps.push({
    id: `astar-${stepIndex++}`,
    type: "visit-node",
    nodeIds: [startId],
    explanation: `A* Start: g[${startId}]=0, h[${startId}]=${Math.round(hScore[startId] * 10) / 10}, f=${Math.round(fScore[startId] * 10) / 10}. Add to open set.`,
    dataStructure: { label: "Open Set", values: [...openSet] },
    scores: getScores(),
    highlightedLine: 0,
  });

  while (openSet.size > 0) {
    // Get node with lowest fScore from openSet
    let current = "";
    let lowestF = Infinity;
    for (const nid of openSet) {
      if (fScore[nid] < lowestF) {
        lowestF = fScore[nid];
        current = nid;
      }
    }

    if (current === targetId) {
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
        id: `astar-${stepIndex++}`,
        type: "complete",
        nodeIds: path,
        edgeIds: pathEdges,
        explanation: `Target ${targetId} reached! Path: ${path.join(" → ")} with total cost ${Math.round(gScore[targetId] * 10) / 10}.`,
        scores: getScores(),
        highlightedLine: 7,
      });
      return steps;
    }

    openSet.delete(current);
    closedSet.add(current);

    steps.push({
      id: `astar-${stepIndex++}`,
      type: "process-node",
      nodeIds: [current],
      explanation: `Process node ${current} (f=${Math.round(fScore[current] * 10) / 10}). Move from open to closed set.`,
      dataStructure: {
        label: "Open Set",
        values: [...openSet],
      },
      scores: getScores(),
      highlightedLine: 2,
    });

    for (const neighbor of adj[current] ?? []) {
      if (closedSet.has(neighbor.nodeId)) continue;

      const tentativeG = gScore[current] + neighbor.weight;

      steps.push({
        id: `astar-${stepIndex++}`,
        type: "inspect-edge",
        nodeIds: [current, neighbor.nodeId],
        edgeIds: [neighbor.edgeId],
        explanation: `Inspect edge ${current} → ${neighbor.nodeId}. Tentative g = ${Math.round(tentativeG * 10) / 10}.`,
        dataStructure: { label: "Open Set", values: [...openSet] },
        scores: getScores(),
        highlightedLine: 3,
      });

      if (tentativeG < gScore[neighbor.nodeId]) {
        parents[neighbor.nodeId] = current;
        gScore[neighbor.nodeId] = tentativeG;
        fScore[neighbor.nodeId] = tentativeG + hScore[neighbor.nodeId];
        openSet.add(neighbor.nodeId);

        steps.push({
          id: `astar-${stepIndex++}`,
          type: "relax-edge",
          nodeIds: [neighbor.nodeId],
          edgeIds: [neighbor.edgeId],
          explanation: `Update ${neighbor.nodeId}: g=${Math.round(tentativeG * 10) / 10}, h=${Math.round(hScore[neighbor.nodeId] * 10) / 10}, f=${Math.round(fScore[neighbor.nodeId] * 10) / 10}.`,
          dataStructure: { label: "Open Set", values: [...openSet] },
          scores: getScores(),
          highlightedLine: 4,
        });
      }
    }
  }

  steps.push({
    id: `astar-${stepIndex++}`,
    type: "complete",
    explanation: `No path found from ${startId} to ${targetId}.`,
    scores: getScores(),
    highlightedLine: 8,
  });

  return steps;
}
