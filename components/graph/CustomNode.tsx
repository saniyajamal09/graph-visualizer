"use client";

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { NODE_COLORS } from "@/lib/animation/colors";
import { VisualNodeState } from "@/lib/animation/types";

export type CustomNodeData = {
  label: string;
  visualState?: VisualNodeState;
  isProcessing?: boolean;
};

function CustomNode({ data }: { data: CustomNodeData }) {
  const state: VisualNodeState = data.visualState ?? "default";
  const colors = NODE_COLORS[state];

  return (
    <div
      className={`relative flex items-center justify-center rounded-full font-bold text-sm select-none transition-all duration-300 ${data.isProcessing ? "node-processing" : ""}`}
      style={{
        width: 48,
        height: 48,
        background: colors.bg,
        border: `3px solid ${colors.border}`,
        color: colors.text,
        boxShadow:
          state !== "default"
            ? `0 0 16px ${colors.border}60`
            : "0 2px 8px rgba(0,0,0,0.4)",
      }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0.6 }} />
      <span>{data.label}</span>
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ opacity: 0.6 }}
      />
    </div>
  );
}

export default memo(CustomNode);
