"use client";

import { useState, useEffect } from 'react';
import { useGraphStore } from '@/store/useGraphStore';
import { Trash2, X } from 'lucide-react';

const COMMON_LABELS = [
    'relates to',
    'depends on',
    'see also',
    'built on',
    'implements',
    'improves'
];

export default function EdgeDetailsPanel() {
    const selectedEdgeId = useGraphStore((s) => s.selectedEdgeId);
    const edges = useGraphStore((s) => s.edges);
    const nodes = useGraphStore((s) => s.nodes);

    const updateEdge = useGraphStore((s) => s.updateEdge);
    const deleteEdge = useGraphStore((s) => s.deleteEdge);
    const setSelectedEdge = useGraphStore((s) => s.setSelectedEdge);

    const selectedEdge = edges.find((e) => e.id === selectedEdgeId);

    // Find source and target nodes for display context
    const sourceNode = selectedEdge ? nodes.find(n => n.id === selectedEdge.source) : null;
    const targetNode = selectedEdge ? nodes.find(n => n.id === selectedEdge.target) : null;

    const [label, setLabel] = useState('');
    const [isDirty, setIsDirty] = useState(false);

    useEffect(() => {
        if (selectedEdge) {
            setLabel(selectedEdge.label as string || '');
            setIsDirty(false);
        }
    }, [selectedEdge]);

    if (!selectedEdge) {
        return null;
        // When no edge selected, we rely on the parent layout or NodeDetailsPanel to fill space
    }

    const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLabel(e.target.value);
        setIsDirty(true);
    };

    const handleUpdate = () => {
        if (selectedEdge && isDirty) {
            updateEdge(selectedEdge.id, label);
            setIsDirty(false);
        }
        setSelectedEdge(null);
    };

    const handleDelete = () => {
        deleteEdge(selectedEdge.id);
        setSelectedEdge(null);
    };

    return (
        <div className="w-80 h-full bg-white border-l flex flex-col shadow-sm">
            <div className="p-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-stone-800">Connection Details</h2>
                <button
                    onClick={() => setSelectedEdge(null)}
                    className="p-1.5 text-stone-400 hover:text-stone-600 rounded-md hover:bg-stone-100 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-6">

                <div className="space-y-3 bg-stone-50 p-3 rounded-lg border border-stone-100">
                    <div>
                        <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">From</span>
                        <div className="mt-1 text-sm font-medium text-stone-800 break-words">
                            {sourceNode?.data?.title || 'Unknown Node'}
                        </div>
                    </div>
                    <div className="w-px h-4 bg-stone-200 ml-2"></div>
                    <div>
                        <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">To</span>
                        <div className="mt-1 text-sm font-medium text-stone-800 break-words">
                            {targetNode?.data?.title || 'Unknown Node'}
                        </div>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-xs font-medium text-stone-500 uppercase">Relationship Label</label>
                    <input
                        list="edit-common-labels"
                        type="text"
                        value={label}
                        onChange={handleLabelChange}
                        className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-stone-900 bg-white"
                        placeholder="e.g. relates to"
                    />
                    <datalist id="edit-common-labels">
                        {COMMON_LABELS.map(l => <option key={l} value={l} />)}
                    </datalist>
                </div>

            </div>

            <div className="p-4 border-t bg-stone-50/50 space-y-2">
                <button
                    onClick={handleUpdate}
                    disabled={!isDirty || !label.trim()}
                    className="w-full py-2 px-4 flex justify-center items-center gap-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:bg-emerald-400 rounded-md transition-colors"
                >
                    Update Connection
                </button>
                <button
                    onClick={handleDelete}
                    className="w-full py-2 px-4 flex justify-center items-center gap-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                    Delete Connection
                </button>
            </div>
        </div>
    );
}
