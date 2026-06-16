export type NodeId = string;

export type GraphNode = {
  id: NodeId;
  label: string;
  x: number;
  y: number;
};

export type GraphEdge = {
  id: string;
  source: NodeId;
  target: NodeId;
  weight: number;
  directed: boolean;
};

export type GraphModel = {
  nodes: GraphNode[];
  edges: GraphEdge[];
  directed: boolean;
  weighted: boolean;
};

export type AdjacencyItem = {
  nodeId: NodeId;
  edgeId: string;
  weight: number;
};

export type AdjacencyList = Record<NodeId, AdjacencyItem[]>;
