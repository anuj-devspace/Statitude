import React from 'react';
import { ShieldCheck, Check, CheckSquare, Layers, GitPullRequest, MapPin, Building, Clock, ExternalLink, ChevronDown, AlertCircle, Printer, Compass, RotateCw } from 'lucide-react';
import StepCard from './StepCard';

export default function RoadmapView({
  procedure,
  progress,
  auditStatus = 'Verified Official Source',
  onToggleStep,
  onOpenStepDetails,
  onExportChecklist,
  onRetry
}) {
  if (!procedure) return null;

  const totalSteps = procedure.steps ? procedure.steps.length : 0;
  const completedSteps = progress?.completedSteps || [];
  const completedCount = completedSteps.length;
  const percent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const sources = procedure.sources || [];
  const failureTitle = procedure.failureTitle || procedure.summary || 'Official procedure could not be verified from the available government sources.';

  return (
    <section className="section preview-section" id="roadmap-preview">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-tag">
            <GitPullRequest size={14} /> Dynamic Bureaucracy Visualizer
          </span>
          <h2 className="section-title" id="roadmapSectionTitle">Verified Civic Roadmap</h2>
          <p className="section-subtitle" id="roadmapSectionSubtitle">
            Every step represents an actual requirement extracted from official government portals with explicit dependencies and document checklists.
          </p>
        </div>

        {/* Dynamic Roadmap Container Card */}
        <div className="dynamic-roadmap-wrapper" id="dynamicRoadmapTarget">
          <div className="roadmap-container-card" id="activeRoadmapContainer">
            
            {/* Source Transparency Section */}
            <div className="transparency-banner">
              <div className="transparency-info-group">
                <ShieldCheck size={20} className="transparency-icon" />
                <div>
                  <strong>Official Government Information:</strong> Procedure verified from published state citizen charters and municipal gazettes.
                  <div style={{ fontSize: '0.72rem', color: '#15803D', marginTop: '2px' }}>
                    Citing <strong>{sources.length} authoritative sources</strong> (.gov.in / .nic.in) · Last audited: <strong>{procedure.lastVerifiedDate || 'September 2026'}</strong>
                  </div>
                </div>
              </div>
              <div className="transparency-badges">
                <span className="badge-source-count">{sources.length} Official Portals</span>
                <span
                  className="badge-verified-status"
                  style={{
                    backgroundColor: procedure.verificationStatus === 'VERIFICATION_REQUIRED'
                      ? '#FEF2F2'
                      : procedure.verificationStatus === 'PARTIALLY_VERIFIED'
                      ? '#FFFBEB'
                      : '#DCFCE7',
                    color: procedure.verificationStatus === 'VERIFICATION_REQUIRED'
                      ? '#991B1B'
                      : procedure.verificationStatus === 'PARTIALLY_VERIFIED'
                      ? '#92400E'
                      : '#166534',
                    borderColor: procedure.verificationStatus === 'VERIFICATION_REQUIRED'
                      ? '#FECACA'
                      : procedure.verificationStatus === 'PARTIALLY_VERIFIED'
                      ? '#FDE68A'
                      : '#BBF7D0'
                  }}
                >
                  {procedure.verificationStatus === 'VERIFICATION_REQUIRED' ? (
                    <>
                      <AlertCircle size={13} /> VERIFICATION REQUIRED
                    </>
                  ) : procedure.verificationStatus === 'PARTIALLY_VERIFIED' ? (
                    <>
                      <AlertCircle size={13} /> PARTIALLY VERIFIED
                    </>
                  ) : (
                    <>
                      <Check size={13} /> {auditStatus || 'VERIFIED'}
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* User Progress Tracker Panel */}
            <div className="user-progress-panel">
              <div className="progress-header">
                <span>
                  <CheckSquare size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                  Your Completion Progress:
                </span>
                <span>
                  <strong>{completedCount} of {totalSteps} Steps Completed</strong> ({percent}%)
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${percent}%` }}></div>
              </div>
            </div>

            {/* Dynamic Overview Header Block */}
            <div className="dynamic-header-block">
              <div className="header-top-row">
                <span className="header-category-badge">
                  <Layers size={13} /> {procedure.category || procedure.serviceCategory || 'Municipal Procedure'}
                </span>
                {procedure.understoodAs && procedure.detectedLanguage && procedure.detectedLanguage !== 'en' && (
                  <span
                    className="badge-understood-as"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.75rem',
                      padding: '3px 10px',
                      background: '#EFF6FF',
                      color: '#1D4ED8',
                      border: '1px solid #BFDBFE',
                      borderRadius: '9999px',
                      fontWeight: 500
                    }}
                  >
                    Understood as: <strong>{procedure.understoodAs}</strong>
                  </span>
                )}
                <span className="step-counter-pill">
                  <GitPullRequest size={13} /> {totalSteps > 0 ? `Dynamic Pipeline: ${totalSteps} Sequential Stages` : 'Dynamic Task: Verification Required'}
                </span>
              </div>

              <h3 className="dynamic-procedure-title">{procedure.task}</h3>
              <p className="dynamic-procedure-summary">
                {procedure.summary || 'Official procedural roadmap extracted from published municipal rules.'}
              </p>

              <div className="procedure-meta-grid">
                <div className="meta-grid-item">
                  <span className="meta-label">Selected Jurisdiction</span>
                  <span className="meta-value">
                    <MapPin size={13} /> {procedure.location}
                  </span>
                </div>
                <div className="meta-grid-item">
                  <span className="meta-label">Department / Authority</span>
                  <span className="meta-value">
                    <Building size={13} /> {procedure.department || procedure.serviceType || 'Municipal Line Department'}
                  </span>
                </div>
                <div className="meta-grid-item">
                  <span className="meta-label">Estimated SLA Turnaround</span>
                  <span className="meta-value">
                    <Clock size={13} /> {procedure.totalProcessingTime || procedure.slaTime || 'Statutory Timeline Varies'}
                  </span>
                </div>
                <div className="meta-grid-item">
                  <span className="meta-label">Primary Official Portal</span>
                  <span className="meta-value source-link">
                    <a
                      href={procedure.officialSourceUrl || sources[0]?.url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={13} /> {procedure.sourceName || sources[0]?.title || 'Official Portal'}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Steps Flow Pipeline */}
            <div className="dynamic-steps-pipeline">
              {totalSteps === 0 ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 1.5rem', background: '#FEF2F2', border: '1.5px dashed #FECACA', borderRadius: 'var(--radius-lg)', margin: '1rem 0' }}>
                  <AlertCircle size={40} style={{ color: '#DC2626', marginBottom: '0.75rem' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#991B1B', marginBottom: '0.4rem' }}>
                    {failureTitle}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#7F1D1D', maxWidth: '580px', margin: '0 auto 1rem auto', lineHeight: 1.55 }}>
                    To ensure accuracy and prevent incorrect guidance, CivicPath does not invent or assume government procedures. Please consult the verified government portals discovered below or visit your local administrative office.
                  </p>

                  {/* Search Context Details */}
                  <div style={{ fontSize: '0.78rem', color: '#991B1B', background: '#FEE2E2', padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', display: 'inline-block', marginBottom: '1.25rem' }}>
                    <span>Task: <strong>{procedure.task}</strong></span> · <span>Location: <strong>{procedure.location}</strong></span>
                    {procedure.searchedQuery && (
                      <div style={{ marginTop: '2px', fontSize: '0.72rem', color: '#B91C1C' }}>
                        Searched Query: <em>"{procedure.searchedQuery}"</em>
                      </div>
                    )}
                  </div>

                  {/* Retry Button */}
                  {(onRetry || procedure.canRetry) && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        id="retryDiscoveryBtn"
                        onClick={onRetry}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1.25rem', fontWeight: 600 }}
                      >
                        <RotateCw size={14} />
                        <span>Try Again</span>
                      </button>
                    </div>
                  )}

                  {/* Discovered Sources / Fallback Links List */}
                  {sources.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxWidth: '560px', margin: '0 auto', textAlign: 'left' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#991B1B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Discovered Official Government Portals:
                      </div>
                      {sources.map((src, i) => (
                        <a
                          key={i}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '0.75rem 1rem',
                            background: '#ffffff',
                            border: '1px solid #FECACA',
                            borderRadius: 'var(--radius-md)',
                            textDecoration: 'none',
                            color: 'inherit',
                            gap: '0.35rem'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                              <ShieldCheck size={16} style={{ color: '#16a34a', flexShrink: 0 }} />
                              <div>
                                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-950)' }}>
                                  {src.title}
                                </div>
                                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                                  {src.domain || 'Official Portal'} · {src.sourceType || src.department || 'Government Directorate'}
                                </div>
                              </div>
                            </div>
                            <ExternalLink size={14} style={{ color: 'var(--primary-600)', flexShrink: 0, marginLeft: '0.5rem' }} />
                          </div>

                          {src.failureReason && (
                            <div style={{ fontSize: '0.72rem', color: '#B91C1C', background: '#FEF2F2', padding: '0.3rem 0.6rem', borderRadius: '4px', borderLeft: '2.5px solid #EF4444' }}>
                              <strong>Status:</strong> {src.failureReason}
                            </div>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                procedure.steps.map((step, index) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isUnlocked = index === 0 || completedSteps.includes(procedure.steps[index - 1].id);
                  const isLast = index === totalSteps - 1;

                  return (
                    <React.Fragment key={step.id}>
                      <StepCard
                        step={step}
                        index={index}
                        isCompleted={isCompleted}
                        isUnlocked={isUnlocked}
                        source={step.source || sources[0]}
                        onToggleComplete={onToggleStep}
                        onOpenDetails={onOpenStepDetails}
                      />
                      {!isLast && (
                        <div className="dynamic-flow-connector">
                          <div className="dynamic-connector-line"></div>
                          <div className="dynamic-connector-icon">
                            <ChevronDown size={14} />
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Bottom Roadmap Footer & Accuracy Disclaimer */}
            <div className="dynamic-roadmap-footer">
              <div className="footer-source-attribution">
                <AlertCircle size={15} />
                <span>Government procedures can change. Always verify the latest information using the linked official source.</span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                id="printChecklistBtn"
                onClick={onExportChecklist}
              >
                <Printer size={14} />
                <span>Export Document Checklist</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
