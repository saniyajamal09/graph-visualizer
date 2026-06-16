import { GraphModel, GraphNode, GraphEdge } from "./types";

export function generateRandomGraph(
  nodeCount: number = 7,
  directed: boolean = false,
  weighted: boolean = true
): GraphModel {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  // Place nodes in a circle
  const cx = 400;
  const cy = 300;
  const radius = 220;

  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    nodes.push({
      id: labels[i],
      label: labels[i],
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    });
  }

  // Create a spanning tree first to ensure connectivity
  const shuffled = [...nodes].sort(() => Math.random() - 0.5);
  for (let i = 1; i < shuffled.length; i++) {
    const src = shuffled[i - 1].id;
    const tgt = shuffled[i].id;
    edges.push({
      id: `${src}-${tgt}`,
      source: src,
      target: tgt,
      weight: weighted ? Math.floor(Math.random() * 9) + 1 : 1,
      directed,
    });
  }

  // Add a few random extra edges
  const extraEdges = Math.floor(nodeCount * 0.8);
  let attempts = 0;
  while (edges.length < shuffled.length - 1 + extraEdges && attempts < 100) {
    attempts++;
    const src = nodes[Math.floor(Math.random() * nodes.length)].id;
    const tgt = nodes[Math.floor(Math.random() * nodes.length)].id;
    if (src === tgt) continue;
    const exists = edges.some(
      (e) =>
        (e.source === src && e.target === tgt) ||
        (!directed && e.source === tgt && e.target === src)
    );
    if (!exists) {
      edges.push({
        id: `${src}-${tgt}`,
        source: src,
        target: tgt,
        weight: weighted ? Math.floor(Math.random() * 9) + 1 : 1,
        directed,
      });
    }
  }

  return { nodes, edges, directed, weighted };
}

export const SAMPLE_GRAPHS: Record<string, GraphModel> = {
  default: {
    directed: false,
    weighted: true,
    nodes: [
      { id: "A", label: "A", x: 400, y: 80 },
      { id: "B", label: "B", x: 180, y: 200 },
      { id: "C", label: "C", x: 620, y: 200 },
      { id: "D", label: "D", x: 100, y: 380 },
      { id: "E", label: "E", x: 310, y: 380 },
      { id: "F", label: "F", x: 490, y: 380 },
      { id: "G", label: "G", x: 700, y: 380 },
    ],
    edges: [
      { id: "A-B", source: "A", target: "B", weight: 4, directed: false },
      { id: "A-C", source: "A", target: "C", weight: 2, directed: false },
      { id: "B-D", source: "B", target: "D", weight: 5, directed: false },
      { id: "B-E", source: "B", target: "E", weight: 3, directed: false },
      { id: "C-F", source: "C", target: "F", weight: 6, directed: false },
      { id: "C-G", source: "C", target: "G", weight: 1, directed: false },
      { id: "D-E", source: "D", target: "E", weight: 2, directed: false },
      { id: "E-F", source: "E", target: "F", weight: 4, directed: false },
      { id: "F-G", source: "F", target: "G", weight: 3, directed: false },
    ],
  },
  dag: {
    directed: true,
    weighted: false,
    nodes: [
      { id: "A", label: "A", x: 400, y: 60 },
      { id: "B", label: "B", x: 200, y: 180 },
      { id: "C", label: "C", x: 600, y: 180 },
      { id: "D", label: "D", x: 100, y: 320 },
      { id: "E", label: "E", x: 340, y: 320 },
      { id: "F", label: "F", x: 540, y: 320 },
      { id: "G", label: "G", x: 400, y: 450 },
    ],
    edges: [
      { id: "A-B", source: "A", target: "B", weight: 1, directed: true },
      { id: "A-C", source: "A", target: "C", weight: 1, directed: true },
      { id: "B-D", source: "B", target: "D", weight: 1, directed: true },
      { id: "B-E", source: "B", target: "E", weight: 1, directed: true },
      { id: "C-E", source: "C", target: "E", weight: 1, directed: true },
      { id: "C-F", source: "C", target: "F", weight: 1, directed: true },
      { id: "D-G", source: "D", target: "G", weight: 1, directed: true },
      { id: "E-G", source: "E", target: "G", weight: 1, directed: true },
    ],
  },
  directed: {
    directed: true,
    weighted: true,
    nodes: [
      { id: "A", label: "A", x: 400, y: 80 },
      { id: "B", label: "B", x: 180, y: 220 },
      { id: "C", label: "C", x: 620, y: 220 },
      { id: "D", label: "D", x: 180, y: 400 },
      { id: "E", label: "E", x: 400, y: 400 },
      { id: "F", label: "F", x: 620, y: 400 },
    ],
    edges: [
      { id: "A-B", source: "A", target: "B", weight: 3, directed: true },
      { id: "A-C", source: "A", target: "C", weight: 5, directed: true },
      { id: "B-D", source: "B", target: "D", weight: 2, directed: true },
      { id: "B-E", source: "B", target: "E", weight: 4, directed: true },
      { id: "C-E", source: "C", target: "E", weight: 1, directed: true },
      { id: "C-F", source: "C", target: "F", weight: 6, directed: true },
      { id: "D-E", source: "D", target: "E", weight: 3, directed: true },
      { id: "E-F", source: "E", target: "F", weight: 2, directed: true },
    ],
  },
};
