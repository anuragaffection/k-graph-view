"use client"
import GraphCanvas from '@/components/GraphCanvas';
import Toolbar from '@/components/Toolbar';
import NodeDetailsPanel from '@/components/NodeDetailsPanel';
import EdgeDetailsPanel from '@/components/EdgeDetailsPanel';
import { useGraphStore } from '@/store/useGraphStore';

function SidePanel() {
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
  const selectedEdgeId = useGraphStore((s) => s.selectedEdgeId);

  if (selectedNodeId) return <NodeDetailsPanel />;
  if (selectedEdgeId) return <EdgeDetailsPanel />;

  return (
    <div className="w-80 h-full bg-white border-l p-6 flex items-center justify-center text-stone-400 text-sm text-center">
      Select a node or connection to view its details
    </div>
  );
}

export default function Home() {
  return (
    <div className="h-screen w-full flex flex-col bg-stone-100 overflow-hidden font-sans">
      <Toolbar />
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 p-4">
          <GraphCanvas />
        </div>
        <SidePanel />
      </div>
    </div>
  );
}
