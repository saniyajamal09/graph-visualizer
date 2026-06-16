import { GraphModel, AdjacencyList, NodeId } from "./types";

export function buildAdjacencyList(graph: GraphModel): AdjacencyList {
  const adj: AdjacencyList = {};

  for (const node of graph.nodes) {
    adj[node.id] = [];
  }

  for (const edge of graph.edges) {
    adj[edge.source].push({
      nodeId: edge.target,
      edgeId: edge.id,
      weight: edge.weight,
    });

    if (!graph.directed) {
      adj[edge.target].push({
        nodeId: edge.source,
        edgeId: edge.id,
        weight: edge.weight,
      });
    }
  }

  return adj;
}

export function buildReverseAdjacencyList(graph: GraphModel): AdjacencyList {
  const adj: AdjacencyList = {};

  for (const node of graph.nodes) {
    adj[node.id] = [];
  }

  for (const edge of graph.edges) {
    adj[edge.target].push({
      nodeId: edge.source,
      edgeId: edge.id,
      weight: edge.weight,
    });
  }

  return adj;
}

export function getNeighbors(adj: AdjacencyList, nodeId: NodeId) {
  return adj[nodeId] ?? [];
}
