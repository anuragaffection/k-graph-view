"use client";

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { useGraphStore } from '@/store/useGraphStore';

function CustomNode({ id, data }: { id: string; data: { title: string; note?: string } }) {
    const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
    const isSelected = selectedNodeId === id;

    return (
        <div
            className={cn(
                "px-4 py-2 shadow-md rounded-md bg-white border-2 border-stone-200 transition-colors",
                isSelected ? "border-blue-500 shadow-lg ring-2 ring-blue-200 ring-offset-1" : "hover:border-stone-300"
            )}
        >
            <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-stone-400" />
            <div className="flex flex-col">
                <div className="font-bold text-sm text-stone-800">{data.title}</div>
                {data.note && (
                    <div className="text-xs text-stone-500 line-clamp-2 max-w-[150px] mt-1">
                        {data.note}
                    </div>
                )}
            </div>
            <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-stone-400" />
        </div>
    );
}

export default memo(CustomNode);
