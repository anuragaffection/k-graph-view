"use client";

import React, { useCallback, useMemo, useEffect, useState } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    Panel,
    ReactFlowProvider,
    useReactFlow,
    SelectionMode,
    EdgeTypes
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useGraphStore } from '@/store/useGraphStore';
import CustomNode from '@/components/CustomNode';
import dagre from 'dagre';
import { AppNode, AppEdge } from '@/store/useGraphStore';

const nodeTypes = {
    custom: CustomNode,
};

// Add a helper layout function using dagre
const getLayoutedElements = (nodes: AppNode[], edges: AppEdge[], direction = 'TB') => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));

    const nodeWidth = 172;
    const nodeHeight = 72;

    dagreGraph.setGraph({ rankdir: direction });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const roundedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        const newNode = {
            ...node,
            position: {
                x: nodeWithPosition.x - nodeWidth / 2,
                y: nodeWithPosition.y - nodeHeight / 2,
            },
        };
        return newNode;
    });

    return { nodes: roundedNodes, edges };
};

const LayoutButton = () => {
    const { fitView } = useReactFlow();
    const nodes = useGraphStore((s) => s.nodes);
    const edges = useGraphStore((s) => s.edges);

    const handleLayout = useCallback(() => {
        const layouted = getLayoutedElements(nodes, edges);
        useGraphStore.setState({ nodes: layouted.nodes, edges: layouted.edges });
        setTimeout(() => {
            fitView({ duration: 800, padding: 0.2 });
        }, 50);
    }, [nodes, edges, fitView]);

    return (
        <button
            onClick={handleLayout}
            className="bg-white px-3 py-1.5 rounded-md border text-sm font-medium shadow-sm hover:bg-stone-50"
        >
            Auto Layout
        </button>
    );
};

function FlowCanvas() {
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        setSelectedNode,
        setSelectedEdge
    } = useGraphStore();

    const [hasHydrated, setHasHydrated] = useState(false);

    useEffect(() => {
        // Prevent SSR hydration mismatch for Zustand persist
        setHasHydrated(true);
    }, []);

    const onNodeClick = useCallback((_: React.MouseEvent, node: AppNode) => {
        setSelectedNode(node.id);
    }, [setSelectedNode]);

    const onEdgeClick = useCallback((_: React.MouseEvent, edge: AppEdge) => {
        setSelectedEdge(edge.id);
    }, [setSelectedEdge]);

    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
        setSelectedEdge(null);
    }, [setSelectedNode, setSelectedEdge]);

    if (!hasHydrated) {
        return null;
    }

    return (
        <div className="w-full h-full bg-stone-50 text-stone-900 border rounded-xl overflow-hidden shadow-inner relative">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onEdgeClick={onEdgeClick}
                onPaneClick={onPaneClick}
                fitView
                panOnScroll
                selectionOnDrag
                panOnDrag={[1, 2]}
                selectionMode={SelectionMode.Partial}
            >
                <Background color="#e5e5e5" gap={16} />
                <Controls />
                <MiniMap zoomable pannable
                    nodeColor={(node) => {
                        const isSelected = useGraphStore.getState().selectedNodeId === node.id;
                        return isSelected ? '#3b82f6' : '#d6d3d1';
                    }}
                />
                <Panel position="top-right">
                    <LayoutButton />
                </Panel>
            </ReactFlow>
        </div>
    );
}

export default function GraphCanvas() {
    return (
        <ReactFlowProvider>
            <FlowCanvas />
        </ReactFlowProvider>
    );
}
