import React, { useState } from 'react';
import { HelpCircle, AlertCircle, FileCheck, Building, CreditCard, Clock, ArrowRight } from 'lucide-react';

export default function ClarificationModal({
  isOpen,
  parsedTask,
  onClose,
  onSelectOption,
  onSubmitLocation
}) {
  const [selectedLoc, setSelectedLoc] = useState(parsedTask?.location || 'Mumbai, Maharashtra');

  if (!isOpen || !parsedTask) return null;

  const isLocationConflict = parsedTask.clarificationType === 'location_conflict';
  const isLocationClarification = (parsedTask.clarificationType === 'location_selection' || parsedTask.isMissingLocation) && !isLocationConflict;
  const isServiceSelection = (parsedTask.clarificationType === 'service_selection' || parsedTask.clarificationType === 'civic_intent_missing') && parsedTask.serviceOptions && parsedTask.serviceOptions.length > 0;

  return (
    <div className="modal-overlay open" id="missingInfoModal" aria-hidden="false">
      <div className="modal-dialog modal-dialog-lg">
        
        <div className="modal-header">
          <div className="modal-title-wrap">
            <HelpCircle size={20} className="modal-title-icon text-amber" id="clarificationModalIcon" />
            <div>
              <h3 id="clarificationModalTitle">
                {parsedTask.clarificationTitle || 'Targeted Service Clarification'}
              </h3>
              <small style={{ color: 'var(--text-muted)' }} id="clarificationModalSubtitle">
                {parsedTask.clarificationSubtitle || 'Multiple official government procedures apply to your query'}
              </small>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body" id="clarificationModalBody">
          {isLocationConflict && (
            <>
              <div style={{ background: '#FEF3C7', border: '1.5px solid #F59E0B', borderRadius: 'var(--radius-md)', padding: '1rem 1.15rem', marginBottom: '1.25rem' }}>
                <div style={{ color: '#92400E', fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem' }}>
                  <AlertCircle size={17} style={{ color: '#D97706' }} /> We found two different locations. Which location do you want to use?
                </div>
                <div style={{ fontSize: '0.85rem', color: '#78350F', lineHeight: 1.6 }}>
                  <div>• <strong>Location detected from your request:</strong> <span style={{ color: '#1E3A8A', fontWeight: 600 }}>{parsedTask.detectedLocationClean || parsedTask.detectedLocation}</span></div>
                  <div>• <strong>Selected location:</strong> <span style={{ color: '#1E3A8A', fontWeight: 600 }}>{parsedTask.selectedLocationClean || parsedTask.selectedLocation}</span></div>
                </div>
              </div>

              <p className="modal-intro" style={{ marginBottom: '0.85rem', fontWeight: 600, color: 'var(--primary-950)' }}>
                Please choose the jurisdiction for your civic roadmap:
              </p>

              <div className="clarification-options-list" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div
                  className="clarification-option-card"
                  style={{ cursor: 'pointer', padding: '1.1rem', border: '2px solid var(--primary-500)', borderRadius: 'var(--radius-md)', background: 'var(--primary-50)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  onClick={() => {
                    const chosenLoc = parsedTask.detectedLocation || 'Mumbai, Maharashtra';
                    const resolved = {
                      ...parsedTask,
                      location: chosenLoc,
                      isMissingLocation: false,
                      hasLocationConflict: false,
                      needsClarification: false,
                      clarificationType: null
                    };
                    onSelectOption(resolved);
                    onClose();
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                      <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>Detected from Query</span>
                    </div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-950)', marginBottom: '0.3rem' }}>
                      Use {parsedTask.detectedLocationClean || parsedTask.detectedLocation}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-body)' }}>
                      Apply in {parsedTask.detectedLocation} based on your typed request.
                    </div>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-700)' }}>
                    <span>Select {parsedTask.detectedLocationClean || parsedTask.detectedLocation}</span>
                    <ArrowRight size={14} />
                  </div>
                </div>

                <div
                  className="clarification-option-card"
                  style={{ cursor: 'pointer', padding: '1.1rem', border: '1.5px solid var(--border-color)', borderRadius: 'var(--radius-md)', background: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  onClick={() => {
                    const chosenLoc = parsedTask.selectedLocation || 'Pune, Maharashtra';
                    const resolved = {
                      ...parsedTask,
                      location: chosenLoc,
                      isMissingLocation: false,
                      hasLocationConflict: false,
                      needsClarification: false,
                      clarificationType: null
                    };
                    onSelectOption(resolved);
                    onClose();
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                      <span className="badge badge-blue" style={{ fontSize: '0.7rem' }}>Dropdown Selection</span>
                    </div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--primary-950)', marginBottom: '0.3rem' }}>
                      Use {parsedTask.selectedLocationClean || parsedTask.selectedLocation}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-body)' }}>
                      Apply in {parsedTask.selectedLocation} as selected in the dropdown.
                    </div>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-700)' }}>
                    <span>Select {parsedTask.selectedLocationClean || parsedTask.selectedLocation}</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </>
          )}
          {parsedTask.clarificationType === 'civic_intent_missing' && (
            <p className="modal-intro" id="missingInfoPrompt">
              <span style={{ color: 'var(--amber-700)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <AlertCircle size={15} /> {parsedTask.clarificationReason || 'No municipal service detected in query.'}
              </span>
              <br />
              <span style={{ marginTop: '0.35rem', display: 'block' }}>
                Please select from one of our verified citizen procedures below:
              </span>
            </p>
          )}

          {isServiceSelection && (
            <>
              {parsedTask.clarificationType !== 'civic_intent_missing' && (
                <p className="modal-intro" id="missingInfoPrompt">
                  Please select the exact official government service you require:
                </p>
              )}
              <div className="clarification-options-list">
                {parsedTask.serviceOptions.map((opt, idx) => (
                  <div
                    key={idx}
                    className="clarification-option-card"
                    data-index={idx}
                    data-key={opt.canonicalKey}
                    onClick={() => {
                      const resolved = {
                        ...parsedTask,
                        task: opt.title,
                        canonicalKey: opt.canonicalKey,
                        location: parsedTask.location || 'Mumbai, Maharashtra',
                        isMissingLocation: false,
                        needsClarification: false
                      };
                      onSelectOption(resolved);
                      onClose();
                    }}
                  >
                    <div className="clarification-card-top">
                      <span className="clarification-card-title">
                        <FileCheck size={16} style={{ color: 'var(--primary-600)' }} />
                        {opt.title}
                      </span>
                      {opt.actOrSection && (
                        <span className="clarification-card-badge">{opt.actOrSection}</span>
                      )}
                    </div>
                    {opt.description && (
                      <div className="clarification-card-desc">{opt.description}</div>
                    )}
                    <div className="clarification-card-meta">
                      <span>
                        <Building size={13} /> {opt.department || 'Official Authority'}
                      </span>
                      {opt.fee && (
                        <span>
                          <CreditCard size={13} /> {opt.fee}
                        </span>
                      )}
                      {opt.timeline && (
                        <span>
                          <Clock size={13} /> {opt.timeline}
                        </span>
                      )}
                      <span className="clarification-select-btn">
                        Select Service <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {isLocationClarification && !isServiceSelection && (
            <>
              <p className="modal-intro" id="missingInfoPrompt">
                To find the exact official municipal procedure for <strong>"{parsedTask.task || parsedTask.rawQuery}"</strong>, please choose your city or municipal jurisdiction:
              </p>
              <div style={{ margin: '1.25rem 0' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>
                  Municipal Jurisdiction:
                </label>
                <select
                  id="missingLocationSelect"
                  className="form-control"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--border-color)', fontSize: '0.95rem' }}
                  value={selectedLoc}
                  onChange={(e) => setSelectedLoc(e.target.value)}
                >
                  <option value="Mumbai, Maharashtra">Mumbai, Maharashtra (MCGM / BMC)</option>
                  <option value="Pune, Maharashtra">Pune, Maharashtra (PMC / PCMC)</option>
                  <option value="Delhi">Delhi (MCD / NDMC)</option>
                  <option value="Bengaluru, Karnataka">Bengaluru, Karnataka (BBMP)</option>
                  <option value="Hyderabad, Telangana">Hyderabad, Telangana (GHMC)</option>
                  <option value="Chennai, Tamil Nadu">Chennai, Tamil Nadu (GCC)</option>
                  <option value="Other Municipal Corporation, India">Other Municipal Corporation, India</option>
                </select>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer" id="clarificationModalFooter">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          {isLocationClarification && !isServiceSelection && (
            <button
              className="btn btn-primary"
              id="submitMissingLocationBtn"
              onClick={() => {
                onSubmitLocation(selectedLoc);
                onClose();
              }}
            >
              Proceed with Selected Location
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
