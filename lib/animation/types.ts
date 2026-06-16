export type AnimationStepType =
  | "visit-node"
  | "process-node"
  | "inspect-edge"
  | "relax-edge"
  | "finalize-node"
  | "finalize-edge"
  | "backtrack"
  | "update-structure"
  | "complete"
  | "error";

export type AnimationStep = {
  id: string;
  type: AnimationStepType;
  nodeIds?: string[];
  edgeIds?: string[];
  highlightedLine?: number;
  explanation: string;
  dataStructure?: {
    label: string;
    values: string[];
  };
  distances?: Record<string, number | typeof Infinity>;
  parents?: Record<string, string | null>;
  scores?: Record<string, { g: number; h: number; f: number }>;
  components?: string[][];
};

export type VisualNodeState =
  | "default"
  | "start"
  | "target"
  | "visiting"
  | "processing"
  | "visited"
  | "finalized"
  | "cycle"
  | "component-0"
  | "component-1"
  | "component-2"
  | "component-3"
  | "component-4";

export type VisualEdgeState =
  | "default"
  | "inspecting"
  | "relaxed"
  | "finalized"
  | "rejected"
  | "mst";

export type VisualState = {
  nodes: Record<string, VisualNodeState>;
  edges: Record<string, VisualEdgeState>;
};
