import { Node, Edge } from '@/types/graph';

export const seedNodes: Node[] = [
    { id: '1', title: 'React', note: 'A JavaScript library for building user interfaces using components.' },
    { id: '2', title: 'Next.js', note: 'React framework with SSR, routing, and API support built in.' },
    { id: '3', title: 'TypeScript', note: 'Typed superset of JavaScript that compiles to plain JS.' },
    { id: '4', title: 'State Management', note: 'Patterns for managing shared application state (Context, Zustand, Redux).' },
    { id: '5', title: 'Component Design', note: 'Principles for building reusable, composable UI components.' },
    { id: '6', title: 'Performance', note: 'Techniques like memoization, lazy loading, and virtualization.' },
    { id: '7', title: 'Testing', note: 'Unit, integration, and e2e testing strategies for frontend apps.' },
    { id: '8', title: 'CSS & Styling', note: 'Styling approaches including Tailwind, CSS Modules, and styled-components.' },
];

export const seedEdges: Edge[] = [
    { id: 'e2-1', source: '2', target: '1', label: 'built on' },
    { id: 'e1-3', source: '1', target: '3', label: 'pairs well with' },
    { id: 'e1-4', source: '1', target: '4', label: 'uses' },
    { id: 'e1-5', source: '1', target: '5', label: 'guides' },
    { id: 'e2-6', source: '2', target: '6', label: 'improves' },
    { id: 'e1-7', source: '1', target: '7', label: 'requires' },
    { id: 'e1-8', source: '1', target: '8', label: 'styled with' },
    { id: 'e4-6', source: '4', target: '6', label: 'impacts' },
    { id: 'e5-6', source: '5', target: '6', label: 'impacts' },
];
