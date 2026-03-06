"use client";

import { useState, useEffect } from 'react';
import { useGraphStore } from '@/store/useGraphStore';
import { Trash2, X } from 'lucide-react';

export default function NodeDetailsPanel() {
    const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
    const nodes = useGraphStore((s) => s.nodes);
    const updateNode = useGraphStore((s) => s.updateNode);
    const deleteNode = useGraphStore((s) => s.deleteNode);
    const setSelectedNode = useGraphStore((s) => s.setSelectedNode);

    const selectedNode = nodes.find((n) => n.id === selectedNodeId);

    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');
    const [isDirty, setIsDirty] = useState(false);

    useEffect(() => {
        if (selectedNode) {
            setTitle(selectedNode.data.title);
            setNote(selectedNode.data.note || '');
            setIsDirty(false);
        }
    }, [selectedNode]);

    if (!selectedNode) return null;

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        setIsDirty(true);
    };

    const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNote(e.target.value);
        setIsDirty(true);
    };

    const handleUpdate = () => {
        if (selectedNode && isDirty) {
            updateNode(selectedNode.id, { title, note });
            setIsDirty(false);
        }
        setSelectedNode(null);
    };

    const handleDelete = () => {
        deleteNode(selectedNode.id);
    };

    return (
        <div className="w-80 h-full bg-white border-l flex flex-col shadow-sm">
            <div className="p-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-stone-800">Node Details</h2>
                <button
                    onClick={() => setSelectedNode(null)}
                    className="p-1.5 text-stone-400 hover:text-stone-600 rounded-md hover:bg-stone-100 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4">
                <div className="space-y-1.5">
                    <label className="text-xs font-medium text-stone-500 uppercase">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={handleTitleChange}
                        className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-stone-900"
                        placeholder="Node title"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="text-xs font-medium text-stone-500 uppercase">Note</label>
                    <textarea
                        value={note}
                        onChange={handleNoteChange}
                        rows={8}
                        className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-stone-700 resize-none"
                        placeholder="Add some notes about this topic..."
                    />
                </div>
            </div>

            <div className="p-4 border-t bg-stone-50/50 space-y-2">
                <button
                    onClick={handleUpdate}
                    disabled={!isDirty || !title.trim()}
                    className="w-full py-2 px-4 flex justify-center items-center gap-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:bg-blue-400 rounded-md transition-colors"
                >
                    Update Node
                </button>
                <button
                    onClick={handleDelete}
                    className="w-full py-2 px-4 flex justify-center items-center gap-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                    Delete Node
                </button>
            </div>
        </div>
    );
}
