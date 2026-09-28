import { MarkerType } from '@xyflow/react';

/**
 * Builds @xyflow/react nodes and edges from a Task's steps array based strictly on step.dependsOn
 */
export function buildDependencyGraph(steps = [], completedStepIds = new Set(), onNodeClick = null) {
  if (!Array.isArray(steps) || steps.length === 0) {
    return { nodes: [], edges: [] };
  }

  // 1. Calculate depth/level of each step via dependsOn
  const stepMap = new Map();
  steps.forEach((s) => stepMap.set(s.stepId, s));

  const depths = new Map();

  function getDepth(stepId, visited = new Set()) {
    if (depths.has(stepId)) return depths.get(stepId);
    if (visited.has(stepId)) return 0; // Avoid cyclic loops

    visited.add(stepId);
    const step = stepMap.get(stepId);
    if (!step || !step.dependsOn || step.dependsOn.length === 0) {
      depths.set(stepId, 0);
      return 0;
    }

    let maxParentDepth = 0;
    for (const parentId of step.dependsOn) {
      const pDepth = getDepth(parentId, new Set(visited));
      if (pDepth + 1 > maxParentDepth) {
        maxParentDepth = pDepth + 1;
      }
    }

    depths.set(stepId, maxParentDepth);
    return maxParentDepth;
  }

  steps.forEach((s) => getDepth(s.stepId));

  // 2. Group steps by depth layer
  const layers = new Map();
  steps.forEach((s) => {
    const d = depths.get(s.stepId) || 0;
    if (!layers.has(d)) layers.set(d, []);
    layers.get(d).push(s);
  });

  const NODE_WIDTH = 260;
  const NODE_HEIGHT = 130;
  const X_SPACING = 310;
  const Y_SPACING = 160;

  const nodes = [];
  const edges = [];

  // 3. Position nodes layer by layer (Left-to-Right layout)
  layers.forEach((stepList, depth) => {
    const totalInLayer = stepList.length;
    stepList.forEach((step, indexInLayer) => {
      const stepIndex = steps.findIndex((s) => s.stepId === step.stepId);
      const isCompleted = completedStepIds.has(step.stepId);
      
      // Check if all prerequisites are completed
      const isUnlocked =
        !step.dependsOn ||
        step.dependsOn.length === 0 ||
        step.dependsOn.every((pId) => completedStepIds.has(pId));

      const x = depth * X_SPACING + 40;
      // Center vertically within layer
      const y = (indexInLayer - (totalInLayer - 1) / 2) * Y_SPACING + 160;

      nodes.push({
        id: step.stepId,
        type: 'stepNode',
        position: { x, y },
        data: {
          step,
          stepNumber: stepIndex + 1,
          isCompleted,
          isUnlocked,
          onSelect: onNodeClick,
        },
      });
    });
  });

  // 4. Create Edges strictly from dependsOn
  steps.forEach((step) => {
    if (Array.isArray(step.dependsOn)) {
      step.dependsOn.forEach((parentId) => {
        if (stepMap.has(parentId)) {
          const parentCompleted = completedStepIds.has(parentId);
          edges.push({
            id: `edge-${parentId}-${step.stepId}`,
            source: parentId,
            target: step.stepId,
            animated: parentCompleted && !completedStepIds.has(step.stepId),
            style: {
              stroke: parentCompleted ? '#10B981' : '#94A3B8',
              strokeWidth: parentCompleted ? 2 : 1.5,
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: parentCompleted ? '#10B981' : '#94A3B8',
              width: 14,
              height: 14,
            },
          });
        }
      });
    }
  });

  return { nodes, edges };
}
