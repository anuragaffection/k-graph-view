"use client";

import { useState } from 'react';
import { useGraphStore } from '@/store/useGraphStore';
import { X } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const COMMON_LABELS = [
    'relates to',
    'depends on',
    'see also',
    'built on',
    'implements',
    'improves'
];

export default function AddEdgeModal({ isOpen, onClose }: Props) {
    const addEdge = useGraphStore((s) => s.addEdge);
    const nodes = useGraphStore((s) => s.nodes);

    const [source, setSource] = useState('');
    const [target, setTarget] = useState('');
    const [label, setLabel] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!source || !target || !label) return;
        if (source === target) return;

        addEdge(source, target, label);

        setSource('');
        setTarget('');
        setLabel('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="px-6 py-4 border-b flex justify-between items-center bg-stone-50">
                    <h3 className="font-semibold text-lg text-stone-800">Create Connection</h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-stone-700">Source Topic <span className="text-red-500">*</span></label>
                        <select
                            required
                            value={source}
                            onChange={(e) => setSource(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white text-stone-900"
                        >
                            <option value="" disabled>Select a source node</option>
                            {nodes.map(n => (
                                <option key={n.id} value={n.id}>{n.data.title}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-stone-700">Target Topic <span className="text-red-500">*</span></label>
                        <select
                            required
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white text-stone-900"
                        >
                            <option value="" disabled>Select a target node</option>
                            {nodes.map(n => (
                                <option key={n.id} value={n.id} disabled={n.id === source}>
                                    {n.data.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-stone-700">Relationship Label <span className="text-red-500">*</span></label>
                        <input
                            required
                            list="common-labels"
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white text-stone-900"
                            placeholder="e.g. relates to"
                        />
                        <datalist id="common-labels">
                            {COMMON_LABELS.map(l => <option key={l} value={l} />)}
                        </datalist>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!source || !target || !label || source === target}
                            className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-md hover:bg-emerald-700 disabled:opacity-50 transition-colors"
                        >
                            Create Edge
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
