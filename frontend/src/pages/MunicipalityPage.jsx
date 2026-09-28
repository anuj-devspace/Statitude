import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  ExternalLink, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';
import taskService from '../services/taskService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useMunicipality } from '../context/MunicipalityContext';

export default function MunicipalityPage() {
  const [municipalities, setMunicipalities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterQuery, setFilterQuery] = useState('');
  const { selectedMunicipality, changeMunicipality } = useMunicipality();
  const navigate = useNavigate();

  useEffect(() => {
    taskService.getMunicipalities().then((data) => {
      setMunicipalities(data);
      setLoading(false);
    });
  }, []);

  const handleSelect = (code) => {
    changeMunicipality(code);
    navigate(`/tasks?municipality=${code}`);
  };

  const filtered = municipalities.filter((m) =>
    m.name?.toLowerCase().includes(filterQuery.toLowerCase()) ||
    m.city?.toLowerCase().includes(filterQuery.toLowerCase()) ||
    m.code?.toLowerCase().includes(filterQuery.toLowerCase())
  );

  if (loading) return <LoadingSpinner message="Loading indexed Maharashtra Municipalities..." />;

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Maharashtra Civic Jurisdictions
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          Indexed Municipal Corporations
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Every municipal corporation enforces specific citizen charters, ward offices, and payment portals. Select your jurisdiction to see exact local requirements.
        </p>
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#FFFFFF', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.85rem', maxWidth: '420px', marginBottom: '1.75rem', boxShadow: 'var(--shadow-sm)' }}>
        <Search size={16} color="var(--text-light)" />
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="Filter by city name or corporation code..."
          style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
        />
      </div>

      {/* Cards Grid */}
      <div className="grid-2">
        {filtered.map((m) => {
          const isCurrent = selectedMunicipality === m.code;

          return (
            <div
              key={m.code}
              className="card card-interactive"
              style={{
                padding: '1.25rem',
                border: isCurrent ? '2px solid var(--primary-600)' : '1px solid var(--border-subtle)',
                background: isCurrent ? 'linear-gradient(135deg, rgba(239, 246, 255, 0.5), #ffffff)' : '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <span className={`badge ${m.code === 'PMC' ? 'badge-pmc' : m.code === 'BMC' ? 'badge-bmc' : m.code === 'PCMC' ? 'badge-pcmc' : 'badge-statewide'}`} style={{ fontSize: '0.75rem', padding: '0.2rem 0.65rem' }}>
                    <MapPin size={12} /> {m.code}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    {m.taskCount} Verified Procedures
                  </span>
                </div>

                <h2 style={{ fontSize: '1.2rem', marginBottom: '0.2rem', color: 'var(--text-main)' }}>
                  {m.name || m.city}
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary-700)', fontWeight: 600, marginBottom: '0.75rem' }}>
                  {m.tagline || `${m.city}, Maharashtra`}
                </p>

                {/* HQ & Address */}
                {m.headquarters && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-body)', background: 'var(--bg-subtle)', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.95rem' }}>
                    <Building2 size={13} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom', color: 'var(--text-muted)' }} />
                    <strong>HQ:</strong> {m.headquarters}
                  </div>
                )}

                {/* Popular Services Checklist */}
                {m.popularServices && m.popularServices.length > 0 && (
                  <div style={{ marginBottom: '1.15rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                      Key Indexed Services:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {m.popularServices.map((svc, i) => (
                        <span key={i} className="doc-tag" style={{ fontSize: '0.7rem' }}>
                          <CheckCircle2 size={11} color="#10b981" /> {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: '0.5rem' }}>
                {m.portalUrl ? (
                  <a
                    href={m.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.75rem' }}
                  >
                    Official Portal <ExternalLink size={11} />
                  </a>
                ) : <div />}

                <button
                  type="button"
                  onClick={() => handleSelect(m.code)}
                  className="btn btn-primary btn-sm"
                >
                  Explore {m.code} Roadmaps <ArrowRight size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
