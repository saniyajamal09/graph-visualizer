"use client";

import { useCallback, useEffect, useMemo } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Connection,
  MarkerType,
  Node,
  Edge,
  BackgroundVariant,
} from "@xyflow/react";
import { useGraphStore } from "@/lib/store/graphStore";
import { computeVisualState } from "@/lib/animation/applyStep";
import CustomNode from "./CustomNode";
import CustomEdge from "./CustomEdge";

const nodeTypes = { custom: CustomNode };
const edgeTypes = { custom: CustomEdge };

function GraphCanvasInner() {
  const {
    graph,
    addEdge: storeAddEdge,
    steps,
    currentStepIndex,
    startNodeId,
    targetNodeId,
  } = useGraphStore();

  const visualState = useMemo(
    () =>
      computeVisualState(
        graph,
        steps,
        currentStepIndex,
        startNodeId,
        targetNodeId
      ),
    [graph, steps, currentStepIndex, startNodeId, targetNodeId]
  );

  const rfNodes: Node[] = useMemo(
    () =>
      graph.nodes.map((n) => ({
        id: n.id,
        type: "custom",
        position: { x: n.x, y: n.y },
        data: {
          label: n.label,
          visualState: visualState.nodes[n.id],
          isProcessing:
            visualState.nodes[n.id] === "processing" ||
            visualState.nodes[n.id] === "visiting",
        },
      })),
    [graph.nodes, visualState.nodes]
  );

  const rfEdges: Edge[] = useMemo(
    () =>
      graph.edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: "custom",
        animated: visualState.edges[e.id] === "inspecting",
        markerEnd: graph.directed
          ? { type: MarkerType.ArrowClosed, color: "#475569" }
          : undefined,
        data: {
          weight: e.weight,
          weighted: graph.weighted,
          visualState: visualState.edges[e.id],
        },
      })),
    [graph.edges, graph.directed, graph.weighted, visualState.edges]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(rfNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(rfEdges);

  useEffect(() => {
    setNodes(rfNodes);
  }, [rfNodes, setNodes]);

  useEffect(() => {
    setEdges(rfEdges);
  }, [rfEdges, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      const id = `${connection.source}-${connection.target}-${Date.now()}`;
      storeAddEdge({
        id,
        source: connection.source,
        target: connection.target,
        weight: 1,
        directed: graph.directed,
      });
    },
    [storeAddEdge, graph.directed]
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      colorMode="dark"
      defaultEdgeOptions={{ type: "custom" }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="#1e293b"
      />
      <Controls />
      <MiniMap
        nodeColor={(node) => {
          const vs = (node.data as { visualState?: string })?.visualState;
          if (vs === "finalized") return "#22c55e";
          if (vs === "processing" || vs === "visiting") return "#f59e0b";
          if (vs === "visited") return "#38bdf8";
          if (vs === "start") return "#3b82f6";
          if (vs === "target") return "#a78bfa";
          if (vs === "cycle") return "#ef4444";
          return "#475569";
        }}
        maskColor="rgba(15,17,23,0.7)"
      />
    </ReactFlow>
  );
}

export default function GraphCanvas() {
  return (
    <ReactFlowProvider>
      <GraphCanvasInner />
    </ReactFlowProvider>
  );
}
