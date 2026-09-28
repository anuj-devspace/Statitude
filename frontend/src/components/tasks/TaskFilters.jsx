import React from 'react';
import { Search, X, Filter, MapPin } from 'lucide-react';

export default function TaskFilters({
  searchQuery,
  onSearchChange,
  selectedMunicipality,
  onMunicipalityChange,
  selectedCategory,
  onCategoryChange,
  categories = []
}) {
  const municipalities = [
    { code: 'ALL', label: 'All Maharashtra' },
    { code: 'PMC', label: 'Pune (PMC)' },
    { code: 'BMC', label: 'Mumbai (BMC)' },
    { code: 'PCMC', label: 'Pimpri-Chinchwad' },
    { code: 'STATEWIDE', label: 'Statewide / Central' }
  ];

  return (
    <div className="card" style={{ marginBottom: '2rem', padding: '1.25rem' }}>
      {/* Top Search Input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)', padding: '0.6rem 0.85rem', marginBottom: '1.25rem' }}>
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by civic keyword (e.g. baby, gumasta, passport, shop act, dukan)..."
          style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.95rem', color: 'var(--text-main)' }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Municipality Pills */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={13} /> Jurisdiction:
          </span>
          {municipalities.map((m) => (
            <button
              key={m.code}
              type="button"
              onClick={() => onMunicipalityChange(m.code)}
              className={`btn btn-sm ${selectedMunicipality === m.code ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Category selector */}
        {categories.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={13} /> Category:
            </span>
            <button
              type="button"
              onClick={() => onCategoryChange('ALL')}
              className={`btn btn-sm ${selectedCategory === 'ALL' ? 'btn-emerald' : 'btn-secondary'}`}
              style={{ fontSize: '0.78rem', padding: '0.25rem 0.65rem' }}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`btn btn-sm ${selectedCategory === cat ? 'btn-emerald' : 'btn-secondary'}`}
                style={{ fontSize: '0.78rem', padding: '0.25rem 0.65rem' }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
