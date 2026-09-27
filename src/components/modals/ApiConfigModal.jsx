import React, { useState } from 'react';
import { Cpu, Info } from 'lucide-react';
import { ConfigService } from '../../services/configService';

export default function ApiConfigModal({ isOpen, onClose, onSave }) {
  const currentConfig = ConfigService.getConfig();
  const [mode, setMode] = useState(currentConfig.mode || 'reference_verified');
  const [apiKey, setApiKey] = useState(currentConfig.geminiApiKey || '');

  if (!isOpen) return null;

  const handleSave = () => {
    const newCfg = {
      mode,
      geminiApiKey: apiKey.trim(),
      strictGovOnly: true,
      lastUpdated: 'September 2026'
    };
    ConfigService.saveConfig(newCfg);
    if (onSave) onSave(newCfg);
    onClose();
  };

  return (
    <div className="modal-overlay open" id="apiConfigModal" aria-hidden="false">
      <div className="modal-dialog">
        
        <div className="modal-header">
          <div className="modal-title-wrap">
            <Cpu size={20} className="modal-title-icon" />
            <h3>CivicPath AI &amp; Extraction Settings</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <p className="modal-intro">
            CivicPath runs with an authoritative <strong>Official Reference Engine</strong> by default. You can also optionally connect your Gemini API Key for live AI structuring.
          </p>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="aiEngineModeSelect">Active Engine Mode:</label>
            <select
              id="aiEngineModeSelect"
              className="form-select"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="reference_verified">Verified Official Reference Engine (Instant &amp; Highly Accurate)</option>
              <option value="gemini_live">Live Gemini AI + Discovery Crawler</option>
            </select>
          </div>

          <div className="form-group" id="geminiKeyGroup" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="geminiApiKeyInput">Gemini API Key (Optional):</label>
            <input
              type="password"
              id="geminiApiKeyInput"
              className="form-control"
              placeholder="AIzaSy..."
              autoComplete="off"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: '0.25rem', display: 'block' }}>
              Keys are saved strictly to your local browser storage (localStorage) and never uploaded to any third party.
            </small>
          </div>

          <div className="faq-item" style={{ background: 'var(--bg-subtle)', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ fontSize: '0.8rem', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Info size={14} /> Fallback Guarantee:
            </h4>
            <p style={{ fontSize: '0.75rem' }}>
              If no API key is provided, CivicPath uses its offline index of published citizen charters, guaranteeing 100% functionality without downtime.
            </p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" id="saveApiConfigBtn" onClick={handleSave}>
            Save Configuration
          </button>
        </div>

      </div>
    </div>
  );
}
