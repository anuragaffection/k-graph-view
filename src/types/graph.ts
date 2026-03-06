export type Node = {
    id: string;
    title: string;
    note?: string;
    position?: { x: number; y: number };
};

export type Edge = {
    id: string;
    source: string;
    target: string;
    label: string;
};

export type GraphState = {
    nodes: Node[];
    edges: Edge[];
};
