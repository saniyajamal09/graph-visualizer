"use client";

import { memo } from "react";
import {
  BaseEdge,
  EdgeProps,
  getBezierPath,
  EdgeLabelRenderer,
} from "@xyflow/react";
import { EDGE_COLORS } from "@/lib/animation/colors";
import { VisualEdgeState } from "@/lib/animation/types";

export type CustomEdgeData = {
  weight?: number;
  weighted?: boolean;
  visualState?: VisualEdgeState;
};

function CustomEdge({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  markerEnd,
}: EdgeProps) {
  const edgeData = data as CustomEdgeData;
  const state: VisualEdgeState = edgeData?.visualState ?? "default";
  const colors = EDGE_COLORS[state];

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: colors.stroke,
          strokeWidth: colors.strokeWidth,
          transition: "stroke 0.3s, stroke-width 0.3s",
        }}
      />
      {edgeData?.weighted && edgeData?.weight !== undefined && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            className="nodrag nopan"
          >
            <span
              style={{
                background: "#0f1117",
                color: colors.stroke,
                border: `1px solid ${colors.stroke}`,
                fontSize: "11px",
                fontWeight: "bold",
                padding: "1px 6px",
                borderRadius: "9999px",
              }}
            >
              {edgeData.weight}
            </span>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export default memo(CustomEdge);
