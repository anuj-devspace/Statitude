import React, { useState } from 'react';
import { Upload, X, FileCheck, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';
import progressService from '../../services/progressService';

export default function ProofUploadModal({ isOpen, onClose, taskId, step, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen || !step) return null;

  const handleFileChange = (e) => {
    setError('');
    setSuccessMsg('');
    const selected = e.target.files[0];
    if (!selected) return;

    // Check size <= 5MB
    if (selected.size > 5 * 1024 * 1024) {
      setError('File is too large. Maximum allowed size is 5 MB.');
      return;
    }

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(selected.type)) {
      setError('Invalid file format. Please upload JPEG, PNG, WebP, or PDF.');
      return;
    }

    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a document file first.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const res = await progressService.uploadProof(taskId, step.stepId, file);
      setSuccessMsg('Document proof verified and attached successfully!');
      if (onUploadSuccess) {
        onUploadSuccess(step.stepId, res.proofDocUrl);
      }
      setTimeout(() => {
        onClose();
        setFile(null);
        setSuccessMsg('');
      }, 1200);
    } catch (err) {
      setError(err.message || 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Upload Official Proof Document</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Step: {step.title} ({step.stepId})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Instructions */}
        <div style={{ background: 'var(--bg-subtle)', padding: '0.85rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--text-body)', marginBottom: '1.25rem' }}>
          <strong>Accepted Proofs:</strong> Receipt, Challan, Token Acknowledgement, or Signed Stamp copy from <em>{step.officeType}</em>. (Max: 5MB, PDF/JPEG/PNG).
        </div>

        {/* File Drop Area */}
        <div
          style={{
            border: '2px dashed var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem 1.5rem',
            textAlign: 'center',
            background: file ? 'var(--primary-50)' : '#FFFFFF',
            cursor: 'pointer',
            marginBottom: '1.25rem',
          }}
          onClick={() => document.getElementById('proofFileInput').click()}
        >
          <input
            type="file"
            id="proofFileInput"
            style={{ display: 'none' }}
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={handleFileChange}
          />
          {file ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <FileCheck size={36} color="#059669" />
              <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{file.name}</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {(file.size / 1024 / 1024).toFixed(2)} MB · Click to choose different file
              </span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <Upload size={32} color="var(--primary-600)" />
              <strong style={{ fontSize: '0.95rem' }}>Click or drop document here to upload</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                Supports JPEG, PNG, WebP, PDF up to 5 MB
              </span>
            </div>
          )}
        </div>

        {/* Error / Success Messages */}
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f43f5e', fontSize: '0.85rem', marginBottom: '1rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {successMsg && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontSize: '0.85rem', marginBottom: '1rem', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> {successMsg}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || uploading}
            className="btn btn-primary"
          >
            {uploading ? (
              <>
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...
              </>
            ) : (
              <>
                <Upload size={16} /> Submit &amp; Verify
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
