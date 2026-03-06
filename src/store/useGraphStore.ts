import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
    Connection,
    EdgeChange,
    NodeChange,
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    Node as FlowNode,
    Edge as FlowEdge,
} from '@xyflow/react';
import { Node, Edge } from '@/types/graph';
import { seedNodes, seedEdges } from '@/lib/seedData';

// We map our domain Node to React Flow's Node
export type AppNodeData = {
    title: string;
    note?: string;
};

export type AppNode = FlowNode<AppNodeData>;
export type AppEdge = FlowEdge;

interface GraphState {
    nodes: AppNode[];
    edges: AppEdge[];
    selectedNodeId: string | null;
    selectedEdgeId: string | null;

    // Actions
    onNodesChange: (changes: NodeChange<AppNode>[]) => void;
    onEdgesChange: (changes: EdgeChange<AppEdge>[]) => void;
    onConnect: (connection: Connection) => void;

    addNode: (node: Omit<Node, 'id'>) => void;
    updateNode: (id: string, data: Partial<AppNodeData>) => void;
    deleteNode: (id: string) => void;

    addEdge: (source: string, target: string, label: string) => void;
    updateEdge: (id: string, label: string) => void;
    deleteEdge: (id: string) => void;

    setSelectedNode: (id: string | null) => void;
    setSelectedEdge: (id: string | null) => void;
    resetGraph: () => void;
}

// Helper to convert our seed data to React Flow format
const getInitialNodes = (): AppNode[] => {
    return seedNodes.map((n, index) => ({
        id: n.id,
        type: 'custom', // We will build a custom node
        position: n.position || { x: (index % 4) * 250, y: Math.floor(index / 4) * 150 }, // simple grid spacing fallback
        data: {
            title: n.title,
            note: n.note,
        },
    }));
};

const getInitialEdges = (): AppEdge[] => {
    return seedEdges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        label: e.label,
        animated: true,
    }));
};

export const useGraphStore = create<GraphState>()(
    persist(
        (set, get) => ({
            nodes: getInitialNodes(),
            edges: getInitialEdges(),
            selectedNodeId: null,
            selectedEdgeId: null,

            onNodesChange: (changes: NodeChange<AppNode>[]) => {
                set({
                    nodes: applyNodeChanges(changes, get().nodes),
                });
            },

            onEdgesChange: (changes: EdgeChange<AppEdge>[]) => {
                set({
                    edges: applyEdgeChanges(changes, get().edges),
                });
            },

            onConnect: (connection: Connection) => {
                set({
                    edges: addEdge({ ...connection, animated: true }, get().edges),
                });
            },

            addNode: (nodeData: Omit<Node, 'id'>) => {
                const id = crypto.randomUUID();
                const newNode: AppNode = {
                    id,
                    type: 'custom',
                    position: nodeData.position || { x: Math.random() * 400, y: Math.random() * 400 },
                    data: {
                        title: nodeData.title,
                        note: nodeData.note,
                    },
                };
                set({ nodes: [...get().nodes, newNode] });
            },

            updateNode: (id: string, data: Partial<AppNodeData>) => {
                set({
                    nodes: get().nodes.map((node) => {
                        if (node.id === id) {
                            return { ...node, data: { ...node.data, ...data } };
                        }
                        return node;
                    }),
                });
            },

            deleteNode: (id: string) => {
                set({
                    nodes: get().nodes.filter((n) => n.id !== id),
                    edges: get().edges.filter((e) => e.source !== id && e.target !== id),
                    selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
                });
            },

            addEdge: (source: string, target: string, label: string) => {
                const id = `e${source}-${target}-${crypto.randomUUID().slice(0, 4)}`;
                const newEdge: AppEdge = {
                    id,
                    source,
                    target,
                    label,
                    animated: true,
                };
                set({ edges: [...get().edges, newEdge] });
            },

            deleteEdge: (id: string) => {
                set({
                    edges: get().edges.filter((e) => e.id !== id),
                });
            },

            updateEdge: (id: string, label: string) => {
                set({
                    edges: get().edges.map((edge) => {
                        if (edge.id === id) {
                            return { ...edge, label };
                        }
                        return edge;
                    }),
                });
            },

            setSelectedNode: (id: string | null) => {
                set({ selectedNodeId: id, selectedEdgeId: null });
            },

            setSelectedEdge: (id: string | null) => {
                set({ selectedEdgeId: id, selectedNodeId: null });
            },

            resetGraph: () => {
                set({
                    nodes: getInitialNodes(),
                    edges: getInitialEdges(),
                    selectedNodeId: null,
                    selectedEdgeId: null,
                });
            },
        }),
        {
            name: 'knowledge-graph-storage',
            // We explicitly map only nodes and edges to avoid storing functions or volatile state
            partialize: (state) => ({ nodes: state.nodes, edges: state.edges }),
        }
    )
);
