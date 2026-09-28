import React, { useState } from 'react';
import { 
  Building, 
  MapPin, 
  FileText, 
  Clock, 
  IndianRupee, 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Upload, 
  MessageSquare, 
  ExternalLink,
  Lock,
  ArrowRight
} from 'lucide-react';
import { formatCurrency, formatDuration } from '../../utils/formatters';

export default function StepCard({ 
  step, 
  stepNumber, 
  index = 0,
  isCompleted = false, 
  isUnlocked = true, 
  onToggleComplete, 
  onOpenUpload, 
  onOpenFeedback,
  onViewOnMap,
  proofDocUrl
}) {
  const [showTooltip, setShowTooltip] = useState(false);
  const hasPrereqs = step.dependsOn && step.dependsOn.length > 0;
  const prereqCount = step.dependsOn ? step.dependsOn.length : 0;
  const tooltipText = prereqCount > 1 
    ? 'Complete the required previous steps first' 
    : 'Complete the previous step first';

  return (
    <div
      className={`step-card ${isCompleted ? 'completed' : ''}`}
      id={`step-${step.stepId}`}
      style={{
        padding: '1.05rem',
        marginBottom: '0.85rem',
        '--step-index': index,
      }}
    >
      {/* Header */}
      <div className="step-header" style={{ marginBottom: '0.55rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
          <div className={`step-number-badge ${isCompleted ? 'completed-badge' : ''}`} style={{ width: 24, height: 24, fontSize: '0.72rem' }}>
            {isCompleted ? <CheckCircle2 size={16} /> : stepNumber}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-light)', letterSpacing: '0.04em' }}>
                STEP {stepNumber} · {step.stepId}
              </span>
            </div>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: 1.3 }}>
              {step.title}
            </h4>
          </div>
        </div>

        {/* Action Toggle / Checkbox */}
        <div
          style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
          onMouseEnter={() => {
            if (!isUnlocked) setShowTooltip(true);
          }}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <button
            type="button"
            disabled={!isUnlocked}
            aria-disabled={!isUnlocked}
            onClick={() => {
              if (isUnlocked && onToggleComplete) {
                onToggleComplete(step.stepId);
              }
            }}
            className={`btn btn-sm ${isCompleted ? 'btn-emerald completed-pop' : !isUnlocked ? 'btn-locked' : 'btn-outline'}`}
            style={{
              whiteSpace: 'nowrap',
              padding: '0.25rem 0.65rem',
              fontSize: '0.75rem',
              cursor: !isUnlocked ? 'not-allowed' : 'pointer',
              background: !isUnlocked ? '#f1f5f9' : undefined,
              borderColor: !isUnlocked ? '#cbd5e1' : undefined,
              color: !isUnlocked ? '#94a3b8' : undefined,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              userSelect: 'none',
            }}
            title={isCompleted ? 'Mark as incomplete' : isUnlocked ? 'Mark as completed' : undefined}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={13} /> Completed
              </>
            ) : !isUnlocked ? (
              <>
                <Lock size={12} color="#94a3b8" /> Locked
              </>
            ) : (
              <>
                <Circle size={13} /> Mark Complete
              </>
            )}
          </button>

          {/* Hover Tooltip for disabled checkbox */}
          {!isUnlocked && showTooltip && (
            <div
              role="tooltip"
              style={{
                position: 'absolute',
                bottom: 'calc(100% + 6px)',
                right: 0,
                background: '#0f172a',
                color: '#ffffff',
                padding: '0.32rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.72rem',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
                zIndex: 60,
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                border: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <span>{tooltipText}</span>
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: '14px',
                  width: 0,
                  height: 0,
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: '5px solid #0f172a',
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Office & Address Box */}
      <div className="step-office-box" style={{ padding: '0.5rem 0.75rem', margin: '0.55rem 0', gap: '0.2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: 'var(--primary-900)', fontSize: '0.825rem' }}>
            <Building size={14} /> {step.officeType}
          </div>

          {step.geo && (
            <button
              type="button"
              onClick={() => onViewOnMap && onViewOnMap(step)}
              className="btn btn-outline btn-sm"
              style={{ padding: '0.15rem 0.45rem', fontSize: '0.7rem', height: 'auto' }}
            >
              <MapPin size={11} /> Look on Map
            </button>
          )}
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-body)' }}>
          <MapPin size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom', color: 'var(--text-muted)' }} />
          {step.address}
        </div>

        {step.geo && (
          <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontFamily: 'JetBrains Mono, monospace' }}>
            GPS: {step.geo.lat.toFixed(4)}° N, {step.geo.lng.toFixed(4)}° E
          </div>
        )}
      </div>

      {/* Documents Required */}
      {step.requiredDocuments && step.requiredDocuments.length > 0 && (
        <div style={{ marginBottom: '0.75rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Required Documents ({step.requiredDocuments.length}):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            {step.requiredDocuments.map((doc, idx) => (
              <span key={idx} className={`doc-tag ${doc.official ? 'official' : ''}`} style={{ padding: '0.15rem 0.45rem', fontSize: '0.7rem' }}>
                <FileText size={11} />
                {doc.name}
                {doc.official && (
                  <span style={{ fontSize: '0.62rem', fontWeight: 800, color: 'var(--primary-700)', marginLeft: '2px' }}>
                    [OFFICIAL]
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Cost, Timings, Holidays Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem', marginBottom: '0.85rem', fontSize: '0.78rem', color: 'var(--text-body)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <IndianRupee size={13} color="#059669" />
          <span>Fee: <strong>{formatCurrency(step.estimatedCost)}</strong></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Clock size={13} color="#3b82f6" />
          <span>Duration: <strong>{formatDuration(step.estimatedDurationMins)}</strong></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Clock size={13} color="#8b5cf6" />
          <span>Timings: {step.officeTimings || '10:00 AM – 5:00 PM'}</span>
        </div>

        {step.holidayNotes && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#b45309' }}>
            <Calendar size={13} />
            <span>Note: {step.holidayNotes}</span>
          </div>
        )}
      </div>

      {/* Prerequisites / Depends On */}
      {hasPrereqs && (
        <div style={{ marginBottom: '0.75rem', padding: '0.45rem 0.65rem', background: '#f8fafc', border: '1px dashed var(--border-default)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem' }}>
          <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Prerequisites:</span>{' '}
          {step.dependsOn.map((pId) => (
            <span key={pId} style={{ display: 'inline-block', background: 'var(--bg-subtle)', padding: '0.1rem 0.35rem', borderRadius: 'var(--radius-xs)', marginRight: '0.25rem', fontFamily: 'monospace' }}>
              {pId}
            </span>
          ))}
        </div>
      )}

      {/* Bottom Step Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.55rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => onOpenUpload && onOpenUpload(step)}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem' }}
          >
            <Upload size={12} /> {proofDocUrl ? 'Proof Attached' : 'Upload Proof'}
          </button>

          <button
            type="button"
            onClick={() => onOpenFeedback && onOpenFeedback(step)}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem' }}
          >
            <MessageSquare size={12} /> Report / Feedback
          </button>
        </div>

        {proofDocUrl && (
          <span style={{ fontSize: '0.72rem', color: '#059669', display: 'flex', alignItems: 'center', gap: '3px', fontWeight: 600 }}>
            <CheckCircle2 size={12} /> Document verified locally
          </span>
        )}
      </div>
    </div>
  );
}
