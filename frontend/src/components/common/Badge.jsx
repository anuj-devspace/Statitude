import React from 'react';
import { ShieldCheck, MapPin, CheckCircle, Clock } from 'lucide-react';
import { getMunicipalityMeta } from '../../utils/formatters';

export function MunicipalityBadge({ code }) {
  const meta = getMunicipalityMeta(code);
  return (
    <span className={`badge ${meta.badgeClass}`}>
      <MapPin size={11} /> {code}
    </span>
  );
}

export function VerifiedBadge({ text = 'Official Statutory Charter' }) {
  return (
    <span className="badge badge-verified">
      <ShieldCheck size={12} /> {text}
    </span>
  );
}

export function StatusBadge({ isCompleted, isUnlocked }) {
  if (isCompleted) {
    return (
      <span className="badge badge-verified">
        <CheckCircle size={12} /> Completed
      </span>
    );
  }
  if (!isUnlocked) {
    return (
      <span className="badge" style={{ background: '#f1f5f9', color: '#64748b' }}>
        <Clock size={12} /> Locked (Prerequisites pending)
      </span>
    );
  }
  return (
    <span className="badge badge-pmc">
      <Clock size={12} /> Ready to Execute
    </span>
  );
}
