"use client";

import { useState } from 'react';
import { useGraphStore } from '@/store/useGraphStore';
import { X } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddNodeModal({ isOpen, onClose }: Props) {
    const addNode = useGraphStore((s) => s.addNode);
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addNode({
            title: title.trim(),
            note: note.trim() || undefined,
        });

        setTitle('');
        setNote('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="px-6 py-4 border-b flex justify-between items-center bg-stone-50">
                    <h3 className="font-semibold text-lg text-stone-800">Create New Topic</h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-stone-700">Title <span className="text-red-500">*</span></label>
                        <input
                            autoFocus
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-stone-900 bg-white"
                            placeholder="e.g. Server Components"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-stone-700">Note</label>
                        <textarea
                            rows={4}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-stone-900 bg-white"
                            placeholder="Optional description..."
                        />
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
                            disabled={!title.trim()}
                            className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                            Create Node
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
