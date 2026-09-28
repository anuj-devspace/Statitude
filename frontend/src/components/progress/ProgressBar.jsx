import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function ProgressBar({ totalSteps = 0, completedCount = 0 }) {
  const percentage = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const isComplete = percentage === 100 && totalSteps > 0;

  return (
    <div className="card" style={{ padding: '0.85rem 1.15rem', marginBottom: '1.15rem', background: isComplete ? 'linear-gradient(135deg, #ecfdf5, #ffffff)' : 'var(--bg-surface)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Your Execution Progress:
          </span>
          {isComplete ? (
            <span className="badge badge-verified" style={{ fontSize: '0.72rem' }}>
              <Sparkles size={11} /> All Steps Completed!
            </span>
          ) : (
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {completedCount} of {totalSteps} steps completed
            </span>
          )}
        </div>

        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: isComplete ? '#059669' : 'var(--primary-600)' }}>
          {percentage}%
        </span>
      </div>

      {/* Progress Bar Line */}
      <div style={{ width: '100%', height: '7px', background: 'var(--bg-muted)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            background: isComplete 
              ? 'linear-gradient(90deg, #10B981, #059669)' 
              : 'linear-gradient(90deg, var(--primary-600), var(--accent-emerald))',
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>
    </div>
  );
}
