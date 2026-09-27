import React, { useState, useEffect } from 'react';
import { ShieldCheck, Code, Download, Check, AlertCircle, Edit3, Save, Layers, Building, Clock, MapPin, FileText, FileEdit, CreditCard, GitCommit, CheckSquare } from 'lucide-react';
import { AdminVerificationService } from '../../services/adminService';

export default function AdminModal({ isOpen, procedure, onClose, onStatusChange, onProcedureUpdate }) {
  if (!isOpen || !procedure) return null;

  const audit = AdminVerificationService.getAuditLog(procedure.id);
  const [currentStatus, setCurrentStatus] = useState(audit.status || procedure.verificationStatus || 'VERIFIED');
  const [adminNotes, setAdminNotes] = useState(audit.notes || '');
  const [activeTab, setActiveTab] = useState('review'); // 'review' | 'steps' | 'sources' | 'json'
  const [isEditing, setIsEditing] = useState(false);
  const [editedProcedure, setEditedProcedure] = useState(JSON.parse(JSON.stringify(procedure)));

  useEffect(() => {
    setEditedProcedure(JSON.parse(JSON.stringify(procedure)));
    const ad = AdminVerificationService.getAuditLog(procedure.id);
    setCurrentStatus(ad.status || procedure.verificationStatus || 'VERIFIED');
    setAdminNotes(ad.notes || '');
  }, [procedure]);

  const sources = procedure.sources || [];

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
    AdminVerificationService.setVerificationStatus(procedure.id, newStatus, adminNotes);
    const updated = {
      ...editedProcedure,
      verificationStatus: newStatus
    };
    setEditedProcedure(updated);
    if (onStatusChange) onStatusChange(newStatus);
    if (onProcedureUpdate) onProcedureUpdate(updated);
  };

  const handleSaveChanges = () => {
    const saved = AdminVerificationService.saveProcedureOverride(procedure.id, {
      ...editedProcedure,
      verificationStatus: currentStatus
    });
    AdminVerificationService.setVerificationStatus(procedure.id, currentStatus, adminNotes);
    setIsEditing(false);
    if (onProcedureUpdate) onProcedureUpdate(saved);
    if (onStatusChange) onStatusChange(currentStatus);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(editedProcedure, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute('href', dataStr);
    dl.setAttribute('download', `${procedure.id || 'procedure'}_schema.json`);
    dl.click();
  };

  return (
    <div
      className="modal-overlay open"
      id="adminModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adminModalTitle"
    >
      <div className="modal-dialog modal-dialog-lg" style={{ maxWidth: '820px' }}>
        
        {/* Modal Header */}
        <div className="modal-header" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)' }}>
          <div className="modal-title-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: 'var(--radius-sm)', background: '#ECFDF5', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#166534' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 id="adminModalTitle" style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary-900)', margin: 0 }}>
                Admin Procedure Review &amp; Verification Panel
              </h3>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Inspect source grounding, validate statutory evidence, and manage procedure verification status
              </div>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close admin modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)', overflowX: 'auto' }}>
          <button
            type="button"
            onClick={() => setActiveTab('review')}
            style={{
              padding: '0.35rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              borderRadius: 'var(--radius-sm)',
              background: activeTab === 'review' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'review' ? 'var(--primary-600)' : 'var(--text-body)',
              boxShadow: activeTab === 'review' ? 'var(--shadow-sm)' : 'none',
              border: activeTab === 'review' ? '1px solid var(--border-color)' : 'none',
              cursor: 'pointer'
            }}
          >
            Procedure Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('steps')}
            style={{
              padding: '0.35rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              borderRadius: 'var(--radius-sm)',
              background: activeTab === 'steps' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'steps' ? 'var(--primary-600)' : 'var(--text-body)',
              boxShadow: activeTab === 'steps' ? 'var(--shadow-sm)' : 'none',
              border: activeTab === 'steps' ? '1px solid var(--border-color)' : 'none',
              cursor: 'pointer'
            }}
          >
            Extracted Steps ({editedProcedure.steps?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sources')}
            style={{
              padding: '0.35rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              borderRadius: 'var(--radius-sm)',
              background: activeTab === 'sources' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'sources' ? 'var(--primary-600)' : 'var(--text-body)',
              boxShadow: activeTab === 'sources' ? 'var(--shadow-sm)' : 'none',
              border: activeTab === 'sources' ? '1px solid var(--border-color)' : 'none',
              cursor: 'pointer'
            }}
          >
            Discovered Sources ({sources.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('json')}
            style={{
              padding: '0.35rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              borderRadius: 'var(--radius-sm)',
              background: activeTab === 'json' ? '#FFFFFF' : 'transparent',
              color: activeTab === 'json' ? 'var(--primary-600)' : 'var(--text-body)',
              boxShadow: activeTab === 'json' ? 'var(--shadow-sm)' : 'none',
              border: activeTab === 'json' ? '1px solid var(--border-color)' : 'none',
              cursor: 'pointer'
            }}
          >
            Raw JSON Schema
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" id="adminModalBody" style={{ padding: '1.25rem', maxHeight: '68vh', overflowY: 'auto' }}>
          
          {/* TAB 1: Procedure Overview & Fast Verification */}
          {activeTab === 'review' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Status Action Toolbar */}
              <div
                style={{
                  background: '#F8FAFC',
                  border: '1.5px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Current Verification Status:
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '2px' }}>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: currentStatus === 'VERIFIED' ? '#DCFCE7' : currentStatus === 'PARTIALLY_VERIFIED' ? '#FFFBEB' : '#FEF2F2',
                        color: currentStatus === 'VERIFIED' ? '#166534' : currentStatus === 'PARTIALLY_VERIFIED' ? '#92400E' : '#991B1B',
                        border: `1px solid ${currentStatus === 'VERIFIED' ? '#BBF7D0' : currentStatus === 'PARTIALLY_VERIFIED' ? '#FDE68A' : '#FECACA'}`
                      }}
                    >
                      {currentStatus}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      · Last Audited: {editedProcedure.lastVerifiedDate || 'September 2026'}
                    </span>
                  </div>
                </div>

                {/* Quick Status Action Buttons */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: '#16A34A', color: '#FFFFFF', fontWeight: 700, padding: '0.35rem 0.75rem' }}
                    onClick={() => handleStatusChange('VERIFIED')}
                  >
                    <Check size={13} /> Mark Verified
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: '#D97706', color: '#FFFFFF', fontWeight: 700, padding: '0.35rem 0.75rem' }}
                    onClick={() => handleStatusChange('PARTIALLY_VERIFIED')}
                  >
                    <AlertCircle size={13} /> Mark Partial
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: '#DC2626', color: '#FFFFFF', fontWeight: 700, padding: '0.35rem 0.75rem' }}
                    onClick={() => handleStatusChange('VERIFICATION_REQUIRED')}
                  >
                    <AlertCircle size={13} /> Require Verification
                  </button>
                </div>
              </div>

              {/* Procedure Details Card */}
              <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--primary-900)', margin: 0 }}>
                    Extracted Civic Procedure Details
                  </h4>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setIsEditing(!isEditing)}
                    style={{ padding: '0.2rem 0.55rem', fontSize: '0.72rem' }}
                  >
                    <Edit3 size={12} /> {isEditing ? 'Cancel Edit' : 'Edit Procedure Info'}
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Task Name:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: '2rem', fontSize: '0.8rem', marginTop: '2px' }}
                        value={editedProcedure.task}
                        onChange={(e) => setEditedProcedure({ ...editedProcedure, task: e.target.value })}
                      />
                    ) : (
                      <div style={{ fontWeight: 700, color: 'var(--primary-900)' }}>{editedProcedure.task}</div>
                    )}
                  </div>

                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Jurisdiction / Location:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: '2rem', fontSize: '0.8rem', marginTop: '2px' }}
                        value={editedProcedure.location}
                        onChange={(e) => setEditedProcedure({ ...editedProcedure, location: e.target.value })}
                      />
                    ) : (
                      <div style={{ fontWeight: 600, color: 'var(--text-body)' }}>
                        <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} /> {editedProcedure.location}
                      </div>
                    )}
                  </div>

                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Department / Line Authority:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: '2rem', fontSize: '0.8rem', marginTop: '2px' }}
                        value={editedProcedure.department || ''}
                        onChange={(e) => setEditedProcedure({ ...editedProcedure, department: e.target.value })}
                      />
                    ) : (
                      <div style={{ fontWeight: 600, color: 'var(--text-body)' }}>
                        <Building size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} /> {editedProcedure.department || 'Municipal Line Department'}
                      </div>
                    )}
                  </div>

                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Statutory SLA / Processing Time:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: '2rem', fontSize: '0.8rem', marginTop: '2px' }}
                        value={editedProcedure.totalProcessingTime || editedProcedure.slaTime || ''}
                        onChange={(e) => setEditedProcedure({ ...editedProcedure, totalProcessingTime: e.target.value, slaTime: e.target.value })}
                      />
                    ) : (
                      <div style={{ fontWeight: 600, color: 'var(--text-body)' }}>
                        <Clock size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} /> {editedProcedure.totalProcessingTime || editedProcedure.slaTime || 'Total processing time cannot be determined from the retrieved official sources.'}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)', fontSize: '0.8rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Statutory Legal Summary:</span>
                  {isEditing ? (
                    <textarea
                      className="form-control"
                      style={{ height: '3.5rem', fontSize: '0.8rem', marginTop: '2px' }}
                      value={editedProcedure.summary || ''}
                      onChange={(e) => setEditedProcedure({ ...editedProcedure, summary: e.target.value })}
                    />
                  ) : (
                    <p style={{ margin: '2px 0 0 0', color: 'var(--text-body)', lineHeight: 1.5 }}>
                      {editedProcedure.summary || 'Official procedural roadmap extracted from published municipal rules.'}
                    </p>
                  )}
                </div>

                {isEditing && (
                  <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={handleSaveChanges}
                      style={{ padding: '0.35rem 0.85rem' }}
                    >
                      <Save size={13} /> Save Procedure Edits
                    </button>
                  </div>
                )}
              </div>

              {/* Admin Audit Notes Box */}
              <div style={{ background: '#F8FAFC', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem 1rem' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary-900)', marginBottom: '0.3rem' }}>
                  Administrative Governance Notes:
                </div>
                <input
                  type="text"
                  className="form-control"
                  style={{ height: '2.2rem', fontSize: '0.8rem' }}
                  placeholder="Add administrative review notes or audit remarks..."
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                />
              </div>

            </div>
          )}

          {/* TAB 2: Extracted Steps Inspector & Field-Level Traceability */}
          {activeTab === 'steps' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {(editedProcedure.steps || []).map((step, idx) => (
                <div
                  key={step.id || idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.9rem 1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span className="step-num-circle" style={{ width: '22px', height: '22px', fontSize: '0.72rem' }}>
                        {step.order}
                      </span>
                      <strong style={{ fontSize: '0.88rem', color: 'var(--primary-900)' }}>{step.title}</strong>
                    </div>
                    <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>{step.stageType}</span>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: 'var(--text-body)', margin: 0, lineHeight: 1.45 }}>
                    {step.description}
                  </p>

                  {/* Time Estimate Review Box */}
                  <div
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '6px',
                      padding: '0.5rem 0.75rem',
                      fontSize: '0.76rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.3rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#0F172A', fontWeight: 700 }}>
                        <Clock size={13} style={{ color: '#0284C7' }} />
                        <span>Gov Processing Time:</span>
                        <span style={{ color: step.governmentProcessingTime && !step.governmentProcessingTime.includes('Not specified') ? '#047857' : '#B45309' }}>
                          {step.governmentProcessingTime || 'Not specified in retrieved official source'}
                        </span>
                      </div>
                      {step.applicantTime && (
                        <div style={{ color: '#64748B', fontSize: '0.72rem' }}>
                          <strong>Applicant Time:</strong> {step.applicantTime}
                        </div>
                      )}
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          padding: '0.1rem 0.45rem',
                          borderRadius: '4px',
                          background: step.timeVerificationStatus === 'VERIFIED' ? '#DCFCE7' : step.timeVerificationStatus === 'PARTIALLY_VERIFIED' ? '#FEF3C7' : '#FEE2E2',
                          color: step.timeVerificationStatus === 'VERIFIED' ? '#166534' : step.timeVerificationStatus === 'PARTIALLY_VERIFIED' ? '#92400E' : '#991B1B'
                        }}
                      >
                        {step.timeVerificationStatus || 'VERIFIED'}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.7rem', color: '#64748B', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span><strong>Unit:</strong> {step.timeUnit || 'unspecified'}</span>
                      <span><strong>Source:</strong> {typeof step.timeSource === 'object' ? (step.timeSource?.title || 'Official Portal') : (step.timeSource || step.source?.title || 'Official Portal')}</span>
                      <span><strong>Verified On:</strong> {step.timeVerifiedDate || editedProcedure.lastVerifiedDate || 'September 2026'}</span>
                    </div>

                    {step.timeEvidence && (
                      <div style={{ fontSize: '0.7rem', color: '#1E293B', background: '#F1F5F9', padding: '0.3rem 0.5rem', borderRadius: '4px', fontStyle: 'italic', borderLeft: '2px solid #0284C7' }}>
                        "{step.timeEvidence}"
                      </div>
                    )}
                  </div>

                  {/* Eligibility */}
                  {step.eligibility && step.eligibility.length > 0 && (
                    <div style={{ fontSize: '0.76rem', color: '#1E40AF', background: '#EFF6FF', padding: '0.35rem 0.6rem', borderRadius: '4px' }}>
                      <strong>Eligibility:</strong> {step.eligibility.join(' · ')}
                    </div>
                  )}

                  {/* Documents & Forms */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.74rem' }}>
                    {step.documents && step.documents.length > 0 && (
                      <span style={{ color: 'var(--text-muted)' }}>
                        <FileText size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                        Docs ({step.documents.length}): <em>{step.documents.map(d => d.name).join(', ')}</em>
                      </span>
                    )}
                    {step.forms && step.forms.length > 0 && (
                      <span style={{ color: 'var(--text-muted)' }}>
                        <FileEdit size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                        Forms: <em>{step.forms.join(', ')}</em>
                      </span>
                    )}
                  </div>

                  {/* Fee, Dept, Dependencies */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.74rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.4rem', color: 'var(--text-muted)' }}>
                    <span>
                      <CreditCard size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                      Fee: <strong>{step.fee || 'Not specified'}</strong>
                    </span>
                    <span>
                      <Building size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                      Dept: <strong>{step.department || 'Line Dept'}</strong>
                    </span>
                    {step.dependsOn && step.dependsOn.length > 0 && (
                      <span>
                        <GitCommit size={12} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
                        Depends On: <em>{step.dependsOn.join(', ')}</em>
                      </span>
                    )}
                  </div>

                  {/* Statutory Evidence */}
                  {step.evidence && (
                    <div style={{ fontSize: '0.72rem', color: '#14532D', background: '#F0FDF4', padding: '0.35rem 0.6rem', borderRadius: '4px', borderLeft: '3px solid #16A34A' }}>
                      <strong>Source Evidence:</strong> {step.evidence}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Multi-Source Official Portals */}
          {activeTab === 'sources' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Authoritative government portals (.gov.in / .nic.in) discovered and verified for this procedure:
              </div>
              {sources.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.75rem 0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary-900)' }}>{s.title}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--primary-600)' }}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      Domain: <strong>{s.domain || 'gov.in'}</strong> · Type: <strong>{s.sourceType || 'Government Portal'}</strong> · Dept: {s.department}
                    </div>
                  </div>
                  <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>
                    {s.verificationStatus || 'VERIFIED'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: Raw JSON Schema Payload */}
          {activeTab === 'json' && (
            <div>
              <pre className="json-viewer-box" style={{ margin: 0, maxHeight: '350px' }}>
                {JSON.stringify(editedProcedure, null, 2)}
              </pre>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ padding: '0.85rem 1.25rem', background: 'var(--bg-subtle)', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn btn-outline"
            id="exportSchemaBtn"
            onClick={handleExportJson}
          >
            <Download size={14} />
            <span>Export Schema JSON</span>
          </button>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                handleSaveChanges();
                onClose();
              }}
            >
              Save &amp; Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
