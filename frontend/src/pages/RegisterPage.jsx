import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, MapPin, Globe, AlertCircle, Loader2, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    language: 'en',
    municipality: 'PMC'
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await register(formData);
      navigate('/tasks');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '440px', padding: '2rem 1.25rem' }}>
      <div className="card" style={{ padding: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <div className="brand-logo-icon" style={{ margin: '0 auto 0.75rem', width: 36, height: 36 }}>
            <Building2 size={20} />
          </div>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>Create Citizen Account</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Start navigating your municipal bureaucracy with ease.
          </p>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--accent-rose-subtle)', color: 'var(--accent-rose)', padding: '0.6rem 0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.8rem' }}>
            <AlertCircle size={15} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              Full Name *
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.75rem', background: '#FFFFFF' }}>
              <User size={15} color="var(--text-light)" />
              <input
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Priya Sharma"
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              Email Address *
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.75rem', background: '#FFFFFF' }}>
              <Mail size={15} color="var(--text-light)" />
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="priya@example.com"
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              Password (Min. 8 characters) *
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.75rem', background: '#FFFFFF' }}>
              <Lock size={15} color="var(--text-light)" />
              <input
                type="password"
                required
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                Primary Municipality
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.65rem', background: '#FFFFFF' }}>
                <MapPin size={15} color="var(--text-light)" />
                <select
                  name="municipality"
                  value={formData.municipality}
                  onChange={handleChange}
                  style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.8rem', color: 'var(--text-main)' }}
                >
                  <option value="PMC">Pune (PMC)</option>
                  <option value="BMC">Mumbai (BMC)</option>
                  <option value="PCMC">Pimpri-Chinchwad</option>
                  <option value="STATEWIDE">Statewide</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                Language
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.65rem', background: '#FFFFFF' }}>
                <Globe size={15} color="var(--text-light)" />
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.8rem', color: 'var(--text-main)' }}
                >
                  <option value="en">English</option>
                  <option value="mr">मराठी (Marathi)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.35rem', padding: '0.55rem' }}
          >
            {submitting ? (
              <>
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Creating account...
              </>
            ) : (
              <>
                <UserPlus size={15} /> Create Account
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.15rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary-600)' }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
