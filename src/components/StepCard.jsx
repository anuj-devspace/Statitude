import React, { useState } from 'react';
import { Check, ShieldCheck, ArrowUpRight, GitCommit, CheckSquare, FileText, FileEdit, CreditCard, MapPin, Info, ExternalLink, Clock, Building, Navigation, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { TimeEstimationService } from '../services/timeEstimationService';
import GovernmentOfficeMap from './GovernmentOfficeMap';

export default function StepCard({
  step,
  index,
  isCompleted,
  isUnlocked,
  source,
  onToggleComplete,
  onOpenDetails
}) {
  const [showMap, setShowMap] = useState(false);
  const sourceObj = step.source || source || { title: 'Official Government Portal', url: '#' };
  const timeInfo = TimeEstimationService.formatStepTimeDisplay(step);
  const isTimeUnspecified = timeInfo.isUnspecified;

  // Determine physical visit & map relevance from step or text analysis
  const method = (step.applicationMethod || '').toLowerCase();
  const stage = (step.stageType || '').toLowerCase();
  const title = (step.title || '').toLowerCase();
  const desc = (step.description || '').toLowerCase();
  const officeLoc = step.officeAddress || step.officeLocation || '';
  const officeTitle = step.officeName || step.office || '';

  const hasInPersonKeywords =
    step.physicalVisitRequired === true ||
    method.includes('in-person') ||
    method.includes('physical') ||
    method.includes('offline') ||
    method.includes('on-site') ||
    method.includes('counter') ||
    method.includes('appearance') ||
    method.includes('hearing') ||
    method.includes('inspection') ||
    method.includes('track') ||
    method.includes('biometric') ||
    stage.includes('inspection') ||
    stage.includes('hearing') ||
    stage.includes('biometric') ||
    stage.includes('scrutiny') ||
    title.includes('appointment') ||
    title.includes('inspection') ||
    title.includes('track test') ||
    title.includes('biometric') ||
    title.includes('appearance') ||
    desc.includes('physically appear') ||
    desc.includes('visit the') ||
    desc.includes('counter a') ||
    desc.includes('inspects on site');

  const hasOnlineKeywords =
    step.applicationUrl ||
    method.includes('online') ||
    method.includes('portal') ||
    stage.includes('online') ||
    stage.includes('digital');

  const isBoth = step.applicationMethod === 'Both' || (hasInPersonKeywords && hasOnlineKeywords && (officeLoc || officeTitle));
  const isOffline = step.applicationMethod === 'Offline' || (hasInPersonKeywords && !isBoth);
  const isPhysical = step.physicalVisitRequired === true || isBoth || isOffline;
  const isMapEligible = step.mapAvailable === true || (isPhysical && Boolean(officeLoc) && step.mapVerificationStatus !== 'UNAVAILABLE');

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    if (!isUnlocked && !isCompleted) return;
    onToggleComplete(step.id);
  };

  return (
    <div
      className={`dynamic-step-card ${isCompleted ? 'completed-step' : ''}`}
      data-step-id={step.id}
      id={`card-${step.id}`}
      onClick={() => onOpenDetails(step)}
    >
      <div className="step-top-row">
        <div className="step-num-badge-wrap">
          <button
            type="button"
            className={`step-checkbox-btn ${isCompleted ? 'checked' : ''}`}
            data-step-id={step.id}
            disabled={!isCompleted && !isUnlocked}
            title={
              isCompleted
                ? `Step ${step.order} completed (Click to uncheck)`
                : isUnlocked
                ? `Mark Step ${step.order} as completed`
                : `Complete Step ${index} first to enable this step`
            }
            onClick={handleCheckboxClick}
          >
            <Check size={16} />
          </button>
          <div className="step-num-circle">{step.order}</div>
          <span className="step-stage-type">{step.stageType || 'Stage'}</span>
          {isBoth ? (
            <span
              className="badge-step-mode badge-both-chip"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                background: '#E0F2FE',
                color: '#0369A1',
                border: '1px solid #BAE6FD'
              }}
            >
              🌐 ONLINE + 🏢 OFFLINE
            </span>
          ) : isOffline ? (
            <span
              className="badge-step-mode badge-offline-chip"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                background: '#FEF3C7',
                color: '#92400E',
                border: '1px solid #FDE68A'
              }}
            >
              🏢 OFFLINE
            </span>
          ) : null}
          <button
            type="button"
            className="btn-why-step-chip"
            data-step-id={step.id}
            aria-label={`Why step ${step.order}: ${step.title}? View source evidence`}
            title="Why this step? View official source evidence"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(step);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '0.2rem 0.55rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--primary-50)',
              color: 'var(--primary-600)',
              border: '1px solid var(--primary-100)',
              cursor: 'pointer',
              marginLeft: '0.25rem'
            }}
          >
            <span>Why this step?</span>
            <span style={{ fontSize: '0.8rem', lineHeight: 1 }}>ⓘ</span>
          </button>
        </div>

        <a
          href={sourceObj.url}
          target="_blank"
          rel="noopener noreferrer"
          className="step-source-chip"
          title={`Verify at ${sourceObj.title}`}
          onClick={(e) => e.stopPropagation()}
        >
          <ShieldCheck size={14} />
          <span>Official Source: {sourceObj.title}</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      <h4 className="dynamic-step-title">{step.title}</h4>
      <p className="dynamic-step-desc">{step.description}</p>

      {/* Real Source-Grounded Time Estimates Block */}
      <div
        className="step-timeline-row"
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
          margin: '0.65rem 0',
          padding: '0.45rem 0.75rem',
          background: isTimeUnspecified ? '#FEF2F2' : '#F0FDF4',
          border: `1px solid ${isTimeUnspecified ? '#FECACA' : '#BBF7D0'}`,
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.78rem'
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontWeight: 700,
            color: isTimeUnspecified ? '#991B1B' : '#166534'
          }}
        >
          <Clock size={13} style={{ flexShrink: 0 }} />
          <span>Processing Time:</span>
          <strong style={{ color: isTimeUnspecified ? '#B91C1C' : '#15803D' }}>
            {timeInfo.processingTimeDisplay}
          </strong>
        </span>

        {timeInfo.applicantTimeDisplay && (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: '#4B5563',
              fontSize: '0.74rem',
              paddingLeft: '0.5rem',
              borderLeft: '1px solid var(--border-color)'
            }}
          >
            <span>Applicant Time:</span>
            <strong>{timeInfo.applicantTimeDisplay}</strong>
          </span>
        )}

        {isTimeUnspecified && (
          <span
            style={{
              marginLeft: 'auto',
              fontSize: '0.68rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              padding: '0.1rem 0.45rem',
              borderRadius: 'var(--radius-full)',
              background: '#FEE2E2',
              color: '#991B1B',
              border: '1px solid #FECACA'
            }}
          >
            Verification required
          </span>
        )}
      </div>

      {/* Mandatory Prior Dependency Banner */}
      {step.dependsOn && step.dependsOn.length > 0 && (
        <div className="step-dependency-banner">
          <GitCommit size={14} />
          <span>
            <strong>Prerequisite Dependency:</strong> Requires prior completion of: <em>{step.dependsOn.join(' & ')}</em>
          </span>
        </div>
      )}

      {/* Prerequisites & Eligibility Box */}
      {step.prerequisites && step.prerequisites.length > 0 && (
        <div className="step-prerequisites-box">
          <div className="prereq-heading">
            <CheckSquare size={14} /> Prerequisites &amp; Eligibility:
          </div>
          <ul className="prereq-list">
            {step.prerequisites.map((p, pIdx) => (
              <li key={pIdx}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Documents & Forms Subsections Grid */}
      {((step.documents && step.documents.length > 0) || (step.forms && step.forms.length > 0)) && (
        <div className="step-subsections-grid">
          {step.documents && step.documents.length > 0 && (
            <div className="subsection-block">
              <span className="subsection-title">
                <FileText size={14} /> Required Documents ({step.documents.length}):
              </span>
              <div className="doc-pills-list">
                {step.documents.map((d, dIdx) => (
                  <span
                    key={dIdx}
                    className={`doc-pill ${d.mandatory ? 'mandatory' : ''}`}
                    title={d.mandatory ? 'Mandatory' : 'Optional'}
                  >
                    {d.name} <span className="doc-pill-tag">{d.format || 'PDF'}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {step.forms && step.forms.length > 0 && (
            <div className="subsection-block">
              <span className="subsection-title">
                <FileEdit size={14} /> Official Forms:
              </span>
              <div className="doc-pills-list">
                {step.forms.map((f, fIdx) => (
                  <span key={fIdx} className="form-pill">{f}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Verified Government Office & Interactive OpenStreetMap Section (Physical / Offline / Both Steps) */}
      {isPhysical && (officeTitle || officeLoc || step.officeType) && (
        <div
          className="step-office-map-section"
          style={{
            margin: '0.75rem 0',
            padding: '0.75rem 0.85rem',
            background: '#F8FAFC',
            border: '1.5px solid #E2E8F0',
            borderRadius: 'var(--radius-md)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-900)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Building size={15} style={{ color: '#0369A1' }} />
              <span>Office: <strong>{officeTitle || step.officeType || 'Designated Government Office'}</strong></span>
            </div>
            {isMapEligible && (
              <button
                type="button"
                className="btn-look-on-map"
                onClick={() => setShowMap(!showMap)}
                style={{
                  background: showMap ? '#F1F5F9' : '#FFFFFF',
                  border: `1px solid ${showMap ? '#94A3B8' : '#0284C7'}`,
                  borderRadius: '6px',
                  padding: '0.22rem 0.6rem',
                  color: showMap ? '#475569' : '#0284C7',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  boxShadow: showMap ? 'none' : '0 1px 2px rgba(2, 132, 199, 0.08)'
                }}
              >
                <MapPin size={13} style={{ color: showMap ? '#64748B' : '#0284C7' }} />
                <span>{showMap ? 'Hide Map' : 'Look on Map'}</span>
                {showMap ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            )}
          </div>

          {officeLoc ? (
            <div style={{ fontSize: '0.74rem', color: '#475569', marginBottom: showMap ? '0.5rem' : '0', display: 'flex', alignItems: 'flex-start', gap: '0.3rem' }}>
              <MapPin size={13} style={{ flexShrink: 0, marginTop: '2px', color: '#DC2626' }} />
              <span><strong>📍 Official Address:</strong> {officeLoc}</span>
            </div>
          ) : (
            <div style={{ fontSize: '0.72rem', color: '#64748B', fontStyle: 'italic', marginBottom: '0.2rem' }}>
              Official physical address not specified in retrieved government source — consult local administrative authority.
            </div>
          )}

          {showMap && isMapEligible && officeLoc && (
            <div style={{ marginTop: '0.5rem' }}>
              <GovernmentOfficeMap
                officeName={officeTitle || 'Government Office'}
                officeAddress={officeLoc}
                officeLocation={officeLoc}
                department={step.department}
                latitude={step.latitude || step.mapCoordinates?.lat}
                longitude={step.longitude || step.mapCoordinates?.lon}
                height="260px"
              />
            </div>
          )}
        </div>
      )}

      {/* Footer Meta: Fee, Dept, Actions */}
      <div className="step-footer-meta">
        <span className="step-fee-tag">
          <CreditCard size={14} /> Fee: {step.fee || 'Exempt / Free'}
        </span>
        <span className="step-dept-tag">
          <MapPin size={14} /> {step.department || step.office || 'Ward Desk'}
        </span>
        <div className="step-card-actions-group">
          <button
            type="button"
            className="btn-open-details"
            data-step-id={step.id}
            aria-label={`Why this step: ${step.title}? View official evidence and details`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(step);
            }}
          >
            <Info size={14} /> Why this step? ⓘ / Details
          </button>
          <a
            href={sourceObj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="step-verify-link-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={14} /> Open Official Portal
          </a>
        </div>
      </div>
    </div>
  );
}
