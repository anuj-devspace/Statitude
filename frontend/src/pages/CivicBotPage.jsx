import React from 'react';
import CivicBotWidget from '../components/chat/CivicBotWidget';
import { Sparkles, MessageSquareCode, ShieldCheck, Globe } from 'lucide-react';
import { useMunicipality } from '../context/MunicipalityContext';

export default function CivicBotPage() {
  const { selectedMunicipality } = useMunicipality();

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem', maxWidth: '820px' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div className="hero-pill" style={{ margin: '0 auto 0.5rem' }}>
          <Sparkles size={12} /> Multilingual Civic NLU
        </div>
        <h1 style={{ fontSize: '1.65rem', marginBottom: '0.35rem' }}>Statitude CivicBot</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Ask in English, हिन्दी, or मराठी. Get statutory steps, required documents, and direct roadmap links.
        </p>
      </div>

      <CivicBotWidget defaultMunicipality={selectedMunicipality === 'ALL' ? 'PMC' : selectedMunicipality} />
    </div>
  );
}
