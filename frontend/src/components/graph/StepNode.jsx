import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Building2, CheckCircle2, Clock, IndianRupee, Lock } from 'lucide-react';
import { formatCurrency, formatDuration } from '../../utils/formatters';

function StepNode({ data }) {
  const { step, stepNumber, isCompleted, isUnlocked, onSelect } = data;

  const borderColor = isCompleted 
    ? '#10B981' 
    : isUnlocked 
    ? '#3B82F6' 
    : '#CBD5E1';

  const bgColor = isCompleted 
    ? '#ECFDF5' 
    : '#FFFFFF';

  return (
    <div
      className="step-node"
      onClick={() => onSelect && onSelect(step)}
      style={{
        width: 260,
        background: bgColor,
        border: `1.5px solid ${borderColor}`,
        borderRadius: '8px',
        padding: '10px 12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        cursor: 'pointer',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        position: 'relative',
        transition: 'all 0.18s ease',
      }}
    >
      {/* Input Target Handle */}
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: borderColor, width: 8, height: 8 }}
      />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: isCompleted ? '#10B981' : isUnlocked ? '#3B82F6' : '#94A3B8',
              color: 'white',
              fontSize: '10px',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isCompleted ? <CheckCircle2 size={12} /> : stepNumber}
          </div>
          <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', letterSpacing: '0.03em' }}>
            {step.stepId}
          </span>
        </div>

        {isCompleted ? (
          <span style={{ fontSize: '9px', fontWeight: 700, color: '#065F46', background: '#A7F3D0', padding: '1px 5px', borderRadius: '999px' }}>
            DONE
          </span>
        ) : !isUnlocked ? (
          <span style={{ fontSize: '9px', fontWeight: 700, color: '#64748B', background: '#F1F5F9', padding: '1px 5px', borderRadius: '999px', display: 'flex', alignItems: 'center', gap: '2px' }}>
            <Lock size={9} /> LOCKED
          </span>
        ) : (
          <span style={{ fontSize: '9px', fontWeight: 700, color: '#1E40AF', background: '#DBEAFE', padding: '1px 5px', borderRadius: '999px' }}>
            NEXT
          </span>
        )}
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: '11.5px',
          fontWeight: 700,
          color: '#0F172A',
          lineHeight: 1.25,
          marginBottom: '5px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {step.title}
      </div>

      {/* Office */}
      <div style={{ fontSize: '10px', color: '#475569', display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '6px' }}>
        <Building2 size={11} color="#64748B" />
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {step.officeType}
        </span>
      </div>

      {/* Metrics Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid #F1F5F9',
          paddingTop: '4px',
          fontSize: '10px',
          color: '#64748B',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          <IndianRupee size={10} color="#059669" />
          <strong>{formatCurrency(step.estimatedCost)}</strong>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          <Clock size={10} color="#3B82F6" />
          <strong>{formatDuration(step.estimatedDurationMins)}</strong>
        </span>
      </div>

      {/* Output Source Handle */}
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: borderColor, width: 8, height: 8 }}
      />
    </div>
  );
}

export default memo(StepNode);
