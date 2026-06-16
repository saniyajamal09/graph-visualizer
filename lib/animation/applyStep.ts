import { AnimationStep, VisualState, VisualNodeState, VisualEdgeState } from "./types";
import { GraphModel } from "../graph/types";

export function computeVisualState(
  graph: GraphModel,
  steps: AnimationStep[],
  currentStepIndex: number,
  startNodeId?: string,
  targetNodeId?: string
): VisualState {
  const nodeState: Record<string, VisualNodeState> = {};
  const edgeState: Record<string, VisualEdgeState> = {};

  // Initialize defaults
  for (const node of graph.nodes) {
    nodeState[node.id] = "default";
  }
  for (const edge of graph.edges) {
    edgeState[edge.id] = "default";
  }

  // Mark start / target
  if (startNodeId && nodeState[startNodeId] !== undefined) {
    nodeState[startNodeId] = "start";
  }
  if (targetNodeId && nodeState[targetNodeId] !== undefined) {
    nodeState[targetNodeId] = "target";
  }

  // Apply steps up to and including currentStepIndex
  for (let i = 0; i <= currentStepIndex && i < steps.length; i++) {
    const step = steps[i];

    switch (step.type) {
      case "visit-node":
        step.nodeIds?.forEach((nid) => {
          if (nid === startNodeId) return;
          if (nid === targetNodeId) return;
          nodeState[nid] = "visiting";
        });
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "inspecting";
        });
        break;

      case "process-node":
        step.nodeIds?.forEach((nid) => {
          if (nid === startNodeId) return;
          if (nid === targetNodeId) return;
          nodeState[nid] = "processing";
        });
        break;

      case "inspect-edge":
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "inspecting";
        });
        break;

      case "relax-edge":
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "relaxed";
        });
        step.nodeIds?.forEach((nid) => {
          if (nid === startNodeId) return;
          if (nid === targetNodeId) return;
          nodeState[nid] = "visiting";
        });
        break;

      case "finalize-node":
        step.nodeIds?.forEach((nid) => {
          if (nid === targetNodeId) return;
          nodeState[nid] = "finalized";
        });
        break;

      case "finalize-edge":
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "finalized";
        });
        break;

      case "backtrack":
        step.nodeIds?.forEach((nid) => {
          if (nid === startNodeId) return;
          nodeState[nid] = "visited";
        });
        break;

      case "update-structure":
        step.nodeIds?.forEach((nid) => {
          if (nid === startNodeId) return;
          if (nid === targetNodeId) return;
          nodeState[nid] = "visited";
        });
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "relaxed";
        });
        break;

      case "complete":
        step.nodeIds?.forEach((nid) => {
          nodeState[nid] = "finalized";
        });
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "finalized";
        });
        // Handle SCC components
        if (step.components) {
          step.components.forEach((comp, idx) => {
            comp.forEach((nid) => {
              nodeState[nid] = `component-${idx % 5}` as VisualNodeState;
            });
          });
        }
        break;

      case "error":
        step.nodeIds?.forEach((nid) => {
          nodeState[nid] = "cycle";
        });
        step.edgeIds?.forEach((eid) => {
          edgeState[eid] = "rejected";
        });
        break;
    }
  }

  return { nodes: nodeState, edges: edgeState };
}
