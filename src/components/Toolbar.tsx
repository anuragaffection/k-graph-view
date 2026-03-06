"use client";

import { useGraphStore } from '@/store/useGraphStore';
import { Plus, Link as LinkIcon, RefreshCcw } from 'lucide-react';
import { useState } from 'react';
import AddEdgeModal from './AddEdgeModal';
import AddNodeModal from './AddNodeModal';

export default function Toolbar() {
    const resetGraph = useGraphStore((s) => s.resetGraph);
    const [isNodeModalOpen, setNodeModalOpen] = useState(false);
    const [isEdgeModalOpen, setEdgeModalOpen] = useState(false);

    return (
        <>
            <div className="h-14 border-b bg-white flex items-center px-6 justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                        <span className="text-white font-bold text-lg">K</span>
                    </div>
                    <h1 className="font-bold text-stone-800 text-lg tracking-tight">Graph View</h1>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setNodeModalOpen(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-md transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add Node
                    </button>

                    <button
                        onClick={() => setEdgeModalOpen(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-md transition-colors"
                    >
                        <LinkIcon className="w-4 h-4" />
                        Add Edge
                    </button>

                    <div className="w-px h-6 bg-stone-200 mx-1"></div>

                    <button
                        onClick={() => {
                            if (window.confirm('Are you sure you want to reset the graph to its initial state?')) {
                                resetGraph();
                            }
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                    >
                        <RefreshCcw className="w-4 h-4" />
                        Reset
                    </button>
                </div>
            </div>

            <AddNodeModal isOpen={isNodeModalOpen} onClose={() => setNodeModalOpen(false)} />
            <AddEdgeModal isOpen={isEdgeModalOpen} onClose={() => setEdgeModalOpen(false)} />
        </>
    );
}
