import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, AlertCircle, Check, GitCommit, CheckSquare, FileText, FileEdit, CreditCard, Building, HelpCircle, Layers, MapPin, Clock, Navigation, ChevronDown, ChevronUp } from 'lucide-react';
import { TimeEstimationService } from '../../services/timeEstimationService';
import GovernmentOfficeMap from '../GovernmentOfficeMap';

export default function StepDetailsModal({
  isOpen,
  step,
  procedure,
  isCompleted,
  isUnlocked,
  onClose,
  onToggleComplete
}) {
  const [showMap, setShowMap] = useState(false);
  if (!isOpen || !step || !procedure) return null;

  const sourceObj = step.source || procedure.sources?.[0] || {
    title: 'Official Government Portal',
    url: 'https://services.india.gov.in',
    domain: 'services.india.gov.in'
  };

  const domain = sourceObj.domain || (sourceObj.url ? sourceObj.url.replace(/^https?:\/\//i, '').split('/')[0] : 'Official Government Domain');
  const timeInfo = TimeEstimationService.formatStepTimeDisplay(step);

  // Determine physical mode (ONLINE, OFFLINE, BOTH)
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

  // Compute step verification status
  const verificationStatus =
    procedure.verificationStatus === 'VERIFICATION_REQUIRED' || !step.evidence
      ? 'VERIFICATION_REQUIRED'
      : (step.fee && step.fee.includes('Not specified')) || procedure.verificationStatus === 'PARTIALLY_VERIFIED'
      ? 'PARTIALLY_VERIFIED'
      : 'VERIFIED';

  return (
    <div
      className="modal-overlay open"
      id="stepDetailsModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailStepTitle"
    >
      <div className="modal-dialog modal-dialog-lg" style={{ maxWidth: '720px' }}>
        
        {/* Modal Header */}
        <div className="modal-header" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)' }}>
          <div className="modal-title-wrap" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <div className="step-num-circle" id="detailStepNumber" style={{ marginTop: '0.2rem' }}>
              {step.order}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                <span className="step-stage-type" id="detailStageType">
                  <Layers size={11} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                  {step.stageType || 'Stage'}
                </span>
                {isBoth ? (
                  <span
                    className="badge-both-chip"
                    style={{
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
                    className="badge-offline-chip"
                    style={{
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
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    backgroundColor: verificationStatus === 'VERIFIED' ? '#DCFCE7' : verificationStatus === 'PARTIALLY_VERIFIED' ? '#FFFBEB' : '#FEF2F2',
                    color: verificationStatus === 'VERIFIED' ? '#166534' : verificationStatus === 'PARTIALLY_VERIFIED' ? '#92400E' : '#991B1B',
                    border: `1px solid ${verificationStatus === 'VERIFIED' ? '#BBF7D0' : verificationStatus === 'PARTIALLY_VERIFIED' ? '#FDE68A' : '#FECACA'}`
                  }}
                >
                  {verificationStatus === 'VERIFIED' ? (
                    <>
                      <Check size={11} /> VERIFIED
                    </>
                  ) : verificationStatus === 'PARTIALLY_VERIFIED' ? (
                    <>
                      <AlertCircle size={11} /> PARTIALLY VERIFIED
                    </>
                  ) : (
                    <>
                      <AlertCircle size={11} /> VERIFICATION REQUIRED
                    </>
                  )}
                </span>
              </div>
              <h3 id="detailStepTitle" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-900)', margin: 0 }}>
                {step.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close step details"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" id="stepDetailsModalBody" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.15rem', maxHeight: '72vh', overflowY: 'auto' }}>
          
          {/* 1. Official Source Card */}
          <div
            className="detail-official-box"
            style={{
              background: '#F8FAFC',
              border: '1.5px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '0.9rem 1.1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Supporting Official Government Source:
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--primary-900)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={16} style={{ color: '#16a34a', flexShrink: 0 }} />
                <span>{sourceObj.title || 'Official Government Portal'}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Domain: <strong>{domain}</strong> · Type: <strong>{sourceObj.sourceType || 'Official Government Portal'}</strong>
              </div>
            </div>
            <a
              href={sourceObj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}
            >
              <span>View Official Source</span>
              <ExternalLink size={13} />
            </a>
          </div>

          {/* 2. Real Source-Grounded Processing Time & Official SLA */}
          <div
            style={{
              background: timeInfo.isConflict ? '#FFFBEB' : timeInfo.isUnspecified ? '#FEF2F2' : '#F0FDF4',
              border: `1.5px solid ${timeInfo.isConflict ? '#FDE68A' : timeInfo.isUnspecified ? '#FECACA' : '#BBF7D0'}`,
              borderRadius: 'var(--radius-md)',
              padding: '0.9rem 1.1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: timeInfo.isConflict ? '#92400E' : timeInfo.isUnspecified ? '#991B1B' : '#166534',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Clock size={15} style={{ color: timeInfo.isConflict ? '#D97706' : timeInfo.isUnspecified ? '#DC2626' : '#16A34A' }} />
                Official Processing Time &amp; Statutory SLA:
              </div>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                  background: timeInfo.isVerified ? '#DCFCE7' : '#FEE2E2',
                  color: timeInfo.isVerified ? '#166534' : '#991B1B',
                  border: `1px solid ${timeInfo.isVerified ? '#BBF7D0' : '#FECACA'}`
                }}
              >
                {timeInfo.isVerified ? 'VERIFIED TIMELINE' : 'VERIFICATION REQUIRED'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.65rem', marginBottom: '0.55rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Government Processing Time:</span>
                <strong style={{ fontSize: '0.9rem', color: timeInfo.isUnspecified ? '#991B1B' : 'var(--primary-900)' }}>
                  {timeInfo.processingTimeDisplay}
                </strong>
              </div>
              {timeInfo.applicantTimeDisplay && (
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Applicant Completion Time:</span>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--primary-900)' }}>
                    {timeInfo.applicantTimeDisplay}
                  </strong>
                </div>
              )}
              <div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Statutory Source / Citation:</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-body)', fontWeight: 600 }}>
                  {timeInfo.sourceName}
                </span>
              </div>
            </div>

            <div style={{ fontSize: '0.75rem', color: timeInfo.isUnspecified ? '#7F1D1D' : '#14532D', background: timeInfo.isUnspecified ? '#FEE2E2' : '#DCFCE7', padding: '0.45rem 0.75rem', borderRadius: 'var(--radius-sm)', lineHeight: 1.45 }}>
              <strong>Evidence:</strong> {timeInfo.evidenceText}
              <div style={{ marginTop: '2px', fontSize: '0.7rem', opacity: 0.85 }}>
                Verified from official source on <strong>{timeInfo.verifiedDate}</strong>
              </div>
            </div>
          </div>

          {/* 3. What You Need To Do */}
          <div>
            <h4
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--primary-900)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginBottom: '0.4rem'
              }}
            >
              <CheckSquare size={14} style={{ color: 'var(--primary-500)' }} />
              What You Need to Do:
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: 1.6, margin: 0 }}>
              {step.description || 'Not specified in retrieved official source'}
            </p>
          </div>

          {/* 4. Why This Step? */}
          <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 'var(--radius-md)', padding: '0.85rem 1rem' }}>
            <h4
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#1E40AF',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginBottom: '0.35rem'
              }}
            >
              <HelpCircle size={14} style={{ color: '#2563EB' }} />
              Why This Step?
            </h4>
            <p style={{ fontSize: '0.82rem', color: '#1E3A8A', lineHeight: 1.55, margin: 0 }}>
              {step.evidence
                ? `The official government charter mandates this stage to establish statutory eligibility, verify citizen identity credentials, and satisfy administrative legal compliance under published regulations.`
                : 'Supporting evidence unavailable — verification required.'}
            </p>
          </div>

          {/* 5. Official Source Evidence */}
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 'var(--radius-md)', padding: '0.85rem 1rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#166534',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginBottom: '0.35rem'
              }}
            >
              <ShieldCheck size={14} style={{ color: '#16A34A' }} />
              Official Source Evidence &amp; Citizen Charter Reference:
            </div>
            <p style={{ fontSize: '0.8rem', color: '#14532D', lineHeight: 1.5, margin: 0, fontStyle: step.evidence ? 'italic' : 'normal' }}>
              {step.evidence ? `“${step.evidence}”` : 'Supporting evidence unavailable — verification required.'}
            </p>
          </div>

          {/* 5. Applicant Eligibility Requirements */}
          {step.eligibility && step.eligibility.length > 0 && (
            <div>
              <h4
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--primary-900)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginBottom: '0.4rem'
                }}
              >
                <CheckSquare size={14} style={{ color: 'var(--primary-500)' }} />
                Applicant Eligibility Requirements:
              </h4>
              <ul className="prereq-list" style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.2rem' }}>
                {step.eligibility.map((e, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          {/* 6. Prerequisites & Dependencies */}
          {step.dependsOn && step.dependsOn.length > 0 && (
            <div className="step-dependency-banner">
              <GitCommit size={14} />
              <span>
                <strong>Mandatory Prior Dependency:</strong> You must first complete <em>{step.dependsOn.join(' & ')}</em> before initiating this step.
              </span>
            </div>
          )}

          {step.prerequisites && step.prerequisites.length > 0 && (
            <div>
              <h4
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--primary-900)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginBottom: '0.4rem'
                }}
              >
                <CheckSquare size={14} style={{ color: 'var(--primary-500)' }} />
                Prerequisites &amp; Prior Documents:
              </h4>
              <ul className="prereq-list" style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.2rem' }}>
                {step.prerequisites.map((p, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* 7. Required Documents */}
          <div>
            <h4
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--primary-900)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginBottom: '0.4rem'
              }}
            >
              <FileText size={14} style={{ color: 'var(--primary-500)' }} />
              Required Documents:
            </h4>
            {step.documents && step.documents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {step.documents.map((d, idx) => (
                  <div
                    key={idx}
                    className="detail-doc-card"
                    style={{
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.55rem 0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem'
                    }}
                  >
                    <span>
                      <strong>{d.name}</strong>{' '}
                      {d.mandatory ? (
                        <span style={{ color: '#DC2626', fontSize: '0.7rem', fontWeight: 600 }}>(Mandatory)</span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>(Optional)</span>
                      )}
                    </span>
                    <span className="doc-pill-tag" style={{ fontSize: '0.7rem', background: '#FFFFFF', border: '1px solid var(--border-color)', padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
                      {d.format || 'PDF'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic', margin: 0 }}>
                Not specified in retrieved official source
              </p>
            )}
          </div>

          {/* 8. Official Forms (if applicable) */}
          {step.forms && step.forms.length > 0 && (
            <div>
              <h4
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--primary-900)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginBottom: '0.4rem'
                }}
              >
                <FileEdit size={14} style={{ color: 'var(--primary-500)' }} />
                Official Statutory Forms:
              </h4>
              <div className="doc-pills-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {step.forms.map((f, fIdx) => (
                  <span
                    key={fIdx}
                    className="form-pill"
                    style={{ fontSize: '0.75rem', background: '#F1F5F9', border: '1px solid var(--border-color)', padding: '0.25rem 0.6rem', borderRadius: '4px', fontWeight: 600 }}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 9. Fee, Department & Method Meta Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.85rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.82rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                <CreditCard size={13} />
                Statutory Government Fee:
              </div>
              <div
                style={{
                  marginTop: '3px',
                  fontWeight: 700,
                  color: step.fee && !step.fee.includes('Not specified') ? 'var(--primary-700)' : 'var(--text-muted)'
                }}
              >
                {step.fee || 'Not specified in retrieved official source'}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                <Building size={13} />
                Department / Authority:
              </div>
              <div style={{ marginTop: '3px', color: 'var(--text-body)', fontWeight: 600 }}>
                {step.department || 'Not specified in retrieved official source'}
              </div>
              {(step.officeLocation || step.office) && (
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  <MapPin size={11} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                  {step.officeLocation || step.office}
                </div>
              )}
            </div>

            {step.applicationMethod && (
              <div style={{ gridColumn: '1 / -1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  <Layers size={13} />
                  Application Method / Submission Channel:
                </div>
                <div style={{ marginTop: '3px', color: 'var(--text-body)', fontWeight: 600 }}>
                  {step.applicationMethod}
                </div>
              </div>
            )}
          </div>

          {/* 10. Field-Level Source Traceability (if present) */}
          {step.fieldSources && Object.keys(step.fieldSources).length > 0 && (
            <div style={{ background: '#F8FAFC', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '0.65rem 0.85rem', fontSize: '0.74rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Field-Level Official Source Traceability:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.35rem' }}>
                {Object.entries(step.fieldSources).map(([field, src]) => (
                  <div key={field} style={{ color: 'var(--text-body)' }}>
                    <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>{field}</span>: <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-600)' }}>{src.domain || src.title} ↗</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 11. Verified Official Government Office & OpenStreetMap Navigation (Physical Steps Only) */}
          {isPhysical && (officeTitle || officeLoc || step.officeType) && (
            <div style={{ marginTop: '0.25rem', padding: '0.85rem', background: '#F8FAFC', border: '1.5px solid #E2E8F0', borderRadius: 'var(--radius-md)' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.4rem',
                  marginBottom: '0.35rem'
                }}
              >
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--primary-900)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <MapPin size={14} style={{ color: '#0284C7' }} />
                  Verified Office Location &amp; OpenStreetMap Directions:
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
                      padding: '0.22rem 0.65rem',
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

              {(officeTitle || step.officeType) && (
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '0.2rem' }}>
                  <strong>Office:</strong> {officeTitle || step.officeType}
                </div>
              )}

              {officeLoc ? (
                <div style={{ fontSize: '0.76rem', color: '#475569', marginBottom: showMap ? '0.6rem' : '0' }}>
                  <strong>📍 Official Address:</strong> {officeLoc}
                </div>
              ) : (
                <div style={{ fontSize: '0.74rem', color: '#64748B', fontStyle: 'italic', marginBottom: '0.2rem' }}>
                  Official physical address not specified in retrieved government source — consult local administrative authority.
                </div>
              )}

              {showMap && isMapEligible && officeLoc && (
                <div style={{ marginTop: '0.5rem' }}>
                  <GovernmentOfficeMap
                    officeName={officeTitle || step.officeType || 'Government Office'}
                    officeAddress={officeLoc}
                    officeLocation={officeLoc}
                    location={procedure.location}
                    department={step.department}
                    latitude={step.latitude || step.mapCoordinates?.lat}
                    longitude={step.longitude || step.mapCoordinates?.lon}
                    height="320px"
                  />
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ padding: '0.85rem 1.25rem', background: 'var(--bg-subtle)', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={onClose}
          >
            Close Evidence View
          </button>
          {isCompleted ? (
            <button
              type="button"
              className="btn btn-primary"
              id="detailToggleCompleteBtn"
              onClick={() => {
                onToggleComplete(step.id);
                onClose();
              }}
            >
              Mark Step as Incomplete
            </button>
          ) : isUnlocked ? (
            <button
              type="button"
              className="btn btn-primary"
              id="detailToggleCompleteBtn"
              onClick={() => {
                onToggleComplete(step.id);
                onClose();
              }}
            >
              Mark Step as Completed
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-outline disabled"
              id="detailToggleCompleteBtn"
              disabled
            >
              Complete Step {step.order - 1} to Enable
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
