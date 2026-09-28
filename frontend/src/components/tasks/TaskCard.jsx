import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Clock, 
  IndianRupee, 
  GitFork, 
  MapPin, 
  Sparkles, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { MunicipalityBadge, VerifiedBadge } from '../common/Badge';
import { formatCurrency, formatDuration } from '../../utils/formatters';

export default function TaskCard({ task, completedCount = 0, index = 0 }) {
  const isAllDone = completedCount > 0 && completedCount === task.steps.length;

  return (
    <div
      className="card card-interactive card-stagger"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '1.1rem',
        '--card-index': index,
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.4rem', marginBottom: '0.55rem' }}>
        <MunicipalityBadge code={task.municipality} />
        {task.verified && <VerifiedBadge text="Statutory" />}
      </div>

      {/* Title */}
      <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem', color: 'var(--text-main)', lineHeight: 1.3 }}>
        <Link to={`/tasks/${task._id}`} style={{ color: 'inherit' }}>
          {task.title}
        </Link>
      </h3>

      {/* Match reason chip if present */}
      {task.matchReason && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.72rem', color: 'var(--primary-700)', background: 'var(--primary-50)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.55rem', width: 'fit-content' }}>
          <Sparkles size={11} /> {task.matchReason}
        </div>
      )}

      {/* Description */}
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.85rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.45 }}>
        {task.description || `Official step-by-step roadmap for ${task.title} in ${task.city}, Maharashtra.`}
      </p>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem', padding: '0.55rem 0.65rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', marginBottom: '0.85rem', fontSize: '0.75rem' }}>
        <div>
          <span style={{ color: 'var(--text-light)', display: 'block', fontSize: '0.68rem' }}>Steps</span>
          <strong style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '3px' }}>
            <GitFork size={12} /> {task.steps.length}
          </strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-light)', display: 'block', fontSize: '0.68rem' }}>Official Cost</span>
          <strong style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '3px' }}>
            <IndianRupee size={12} /> {formatCurrency(task.totalCost || 0).replace('₹', '')}
          </strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-light)', display: 'block', fontSize: '0.68rem' }}>Time</span>
          <strong style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '3px' }}>
            <Clock size={12} /> {formatDuration(task.totalDurationMins || 60)}
          </strong>
        </div>
      </div>

      {/* Footer / Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.65rem', borderTop: '1px solid var(--border-subtle)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <MapPin size={12} /> {task.city}
        </span>

        <Link to={`/tasks/${task._id}`} className="btn btn-outline btn-sm" style={{ padding: '0.25rem 0.65rem', fontSize: '0.75rem' }}>
          View Roadmap <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
