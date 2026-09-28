import React, { useMemo } from 'react';
import { 
  ReactFlow, 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState 
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import StepNode from './StepNode';
import { buildDependencyGraph } from '../../utils/graphBuilder';
import { Info } from 'lucide-react';

const nodeTypes = {
  stepNode: StepNode,
};

export default function DependencyGraph({ task, completedSteps = [], onSelectStep }) {
  const completedSet = useMemo(() => {
    return new Set(completedSteps.map((s) => s.stepId));
  }, [completedSteps]);

  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    return buildDependencyGraph(task.steps, completedSet, onSelectStep);
  }, [task, completedSet, onSelectStep]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div style={{ position: 'relative', width: '100%', height: '440px', background: '#F8FAFC', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
      {/* Legend Banner */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 10,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(6px)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-sm)',
          padding: '6px 10px',
          fontSize: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: 'var(--shadow-xs)',
        }}
      >
        <span style={{ fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '3px' }}>
          <Info size={12} color="var(--primary-600)" /> Legend:
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981' }} /> Done
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#3B82F6' }} /> Unlocked
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#94A3B8' }} /> Locked
        </span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.4}
        maxZoom={1.5}
      >
        <Background color="#CBD5E1" gap={14} size={1} />
        <Controls position="bottom-right" style={{ transform: 'scale(0.85)', transformOrigin: 'bottom right' }} />
        <MiniMap 
          nodeStrokeWidth={2}
          nodeColor={(n) => {
            if (completedSet.has(n.id)) return '#10B981';
            return '#3B82F6';
          }}
          position="bottom-left"
          style={{ width: 110, height: 70, borderRadius: '6px', border: '1px solid var(--border-subtle)' }}
        />
      </ReactFlow>
    </div>
  );
}
