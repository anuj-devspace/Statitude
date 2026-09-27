import React, { useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { MapPin, Clock, FileText, CheckCircle2, ShieldAlert, IndianRupee } from 'lucide-react';
import type { TaskStep, CompletedStep } from '../types';
import { formatRupees } from '../lib/utils';

interface CustomNodeData {
  step: TaskStep;
  stepNumber: number;
  isCompleted: boolean;
  isBlocked: boolean;
  onSelectNode: (stepId: string) => void;
}

// Custom Node Component for React Flow
const StepNode: React.FC<{ data: CustomNodeData }> = ({ data }) => {
  const { step, stepNumber, isCompleted, isBlocked, onSelectNode } = data;

  let borderStyle = 'border-slate-700 bg-[#1E2E4A]';
  if (isCompleted) {
    borderStyle = 'border-emerald-500/80 bg-[#16233A] shadow-[0_0_20px_rgba(34,197,94,0.2)]';
  } else if (isBlocked) {
    borderStyle = 'border-amber-500/60 bg-[#1E2E4A]/90 opacity-70';
  } else {
    borderStyle = 'border-[#A97B2E]/60 bg-[#1E2E4A] hover:border-[#D4AF37] shadow-[0_0_15px_rgba(169,123,46,0.15)]';
  }

  return (
    <div
      onClick={() => onSelectNode(step.stepId)}
      className={`relative w-72 rounded-2xl border-2 p-4 text-white transition-all duration-300 cursor-pointer ${borderStyle}`}
    >
      <Handle type="target" position={Position.Top} className="!bg-[#A97B2E] !w-3 !h-3" />

      {/* Header Badge */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-6 rounded-full bg-[#A97B2E] text-white text-xs font-bold font-mono flex items-center justify-center">
            {stepNumber}
          </span>
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#E6C687] truncate max-w-[150px]">
            {step.officeType}
          </span>
        </div>

        {isCompleted ? (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/40">
            <CheckCircle2 className="w-3 h-3" /> Done
          </span>
        ) : isBlocked ? (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">
            <ShieldAlert className="w-3 h-3" /> Blocked
          </span>
        ) : (
          <span className="text-[10px] font-semibold text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
            Pending
          </span>
        )}
      </div>

      {/* Title */}
      <h4 className="font-serif font-bold text-sm text-slate-100 line-clamp-2 leading-snug mb-2">
        {step.title}
      </h4>

      {/* Office & Address */}
      <div className="flex items-start gap-1.5 text-xs text-slate-400 mb-3 line-clamp-1">
        <MapPin className="w-3.5 h-3.5 text-[#A97B2E] shrink-0 mt-0.5" />
        <span className="truncate">{step.address || step.officeLocation?.address || 'Municipal Ward Office'}</span>
      </div>

      {/* Footer Metrics */}
      <div className="grid grid-cols-3 gap-1 pt-2.5 border-t border-slate-800 text-[11px]">
        <div className="flex items-center gap-1 text-slate-300">
          <Clock className="w-3 h-3 text-[#A97B2E]" />
          <span>{step.estimatedDays || 1}d</span>
        </div>
        <div className="flex items-center gap-1 text-slate-300">
          <FileText className="w-3 h-3 text-sky-400" />
          <span>{step.requiredDocuments?.length || 0} docs</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 font-medium">
          <IndianRupee className="w-3 h-3" />
          <span>{formatRupees(step.estimatedCostInRupees ?? step.estimatedCost ?? 0)}</span>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-[#A97B2E] !w-3 !h-3" />
    </div>
  );
};

const nodeTypes = {
  stepNode: StepNode,
};

interface DependencyGraphProps {
  steps: TaskStep[];
  completedSteps?: CompletedStep[];
  onSelectStep: (stepId: string) => void;
}

export const DependencyGraph: React.FC<DependencyGraphProps> = ({
  steps,
  completedSteps = [],
  onSelectStep,
}) => {
  const completedSet = useMemo(() => {
    return new Set(completedSteps.map((s) => s.stepId));
  }, [completedSteps]);

  // Compute Nodes & Edges layout dynamically
  const { nodes, edges } = useMemo(() => {
    const nodeMap = new Map<string, TaskStep>();
    steps.forEach((step) => nodeMap.set(step.stepId, step));

    // Simple DAG layout calculation by rank/layer
    const layers: string[][] = [];
    const stepLayerMap = new Map<string, number>();

    // Step 1: Assign layers based on prerequisite depth
    steps.forEach((step) => {
      let maxPrereqLayer = -1;
      const prereqs = step.dependsOnStepIds || step.dependsOn || [];
      if (prereqs.length > 0) {
        prereqs.forEach((pId) => {
          const pLayer = stepLayerMap.get(pId) ?? 0;
          if (pLayer > maxPrereqLayer) maxPrereqLayer = pLayer;
        });
      }
      const layer = maxPrereqLayer + 1;
      stepLayerMap.set(step.stepId, layer);

      while (layers.length <= layer) layers.push([]);
      layers[layer].push(step.stepId);
    });

    const flowNodes: Node[] = [];
    const flowEdges: Edge[] = [];

    // Position calculation parameters
    const LAYER_HEIGHT = 220;
    const NODE_WIDTH = 320;

    layers.forEach((layerStepIds, layerIndex) => {
      const totalWidth = layerStepIds.length * NODE_WIDTH;
      const startX = -totalWidth / 2 + NODE_WIDTH / 2;

      layerStepIds.forEach((stepId, index) => {
        const step = nodeMap.get(stepId);
        if (!step) return;

        const prereqs = step.dependsOnStepIds || step.dependsOn || [];
        const isCompleted = completedSet.has(stepId);
        const hasUnmetPrereq = prereqs.some((pId) => !completedSet.has(pId));
        const isBlocked = !isCompleted && hasUnmetPrereq;

        const x = startX + index * NODE_WIDTH;
        const y = layerIndex * LAYER_HEIGHT + 50;

        flowNodes.push({
          id: stepId,
          type: 'stepNode',
          position: { x, y },
          data: {
            step,
            stepNumber: steps.findIndex((s) => s.stepId === stepId) + 1,
            isCompleted,
            isBlocked,
            onSelectNode: onSelectStep,
          },
        });

        // Add edges from dependencies
        prereqs.forEach((prereqId) => {
          const isPrereqDone = completedSet.has(prereqId);
          flowEdges.push({
            id: `edge-${prereqId}-${stepId}`,
            source: prereqId,
            target: stepId,
            animated: !isCompleted && isPrereqDone,
            style: {
              stroke: isCompleted
                ? '#22C55E'
                : isPrereqDone
                ? '#A97B2E'
                : '#475569',
              strokeWidth: 2,
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: isCompleted ? '#22C55E' : '#A97B2E',
            },
          });
        });
      });
    });

    return { nodes: flowNodes, edges: flowEdges };
  }, [steps, completedSet, onSelectStep]);

  return (
    <div className="w-full h-[600px] rounded-2xl bg-[#16233A] border border-slate-700/80 overflow-hidden relative shadow-2xl">
      
      {/* Visual Header Banner */}
      <div className="absolute top-4 left-4 z-10 bg-[#1E2E4A]/90 border border-slate-700 backdrop-blur-md px-4 py-2 rounded-xl text-xs flex items-center gap-4 text-slate-300">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A97B2E]"></span>
          <span>In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500"></span>
          <span>Prerequisite Locked</span>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
        className="bg-[#16233A]"
      >
        <Background color="#334155" gap={20} size={1} />
        <Controls className="!bg-[#1E2E4A] !border-slate-700 !text-white" />
        <MiniMap
          nodeColor={(node) => {
            if (node.data?.isCompleted) return '#22C55E';
            if (node.data?.isBlocked) return '#64748B';
            return '#A97B2E';
          }}
          className="!bg-[#16233A] !border-slate-700 rounded-lg overflow-hidden"
        />
      </ReactFlow>
    </div>
  );
};
