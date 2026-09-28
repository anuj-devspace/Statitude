import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Lock, Mail, AlertCircle, Loader2, Sparkles, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/tasks';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="container" style={{ maxWidth: '420px', padding: '2rem 1.25rem' }}>
      <div className="card" style={{ padding: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <div className="brand-logo-icon" style={{ margin: '0 auto 0.75rem', width: 36, height: 36 }}>
            <Building2 size={20} />
          </div>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>Sign In to Statitude</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Access saved progress, upload document receipts, and track tasks.
          </p>
        </div>

        {/* Demo Quick Fill */}
        <div style={{ background: 'var(--bg-subtle)', padding: '0.65rem 0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.15rem', fontSize: '0.78rem' }}>
          <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={12} color="var(--primary-600)" /> Quick Demo Credentials:
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => fillDemo('priya@example.com', 'User@1234')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}
            >
              Citizen (Priya - PMC)
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@civicflow.in', 'Admin@1234')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}
            >
              Admin (CivicFlow)
            </button>
          </div>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--accent-rose-subtle)', color: 'var(--accent-rose)', padding: '0.6rem 0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.8rem' }}>
            <AlertCircle size={15} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
              Email Address
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.75rem', background: '#FFFFFF' }}>
              <Mail size={15} color="var(--text-light)" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
              Password
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '0.45rem 0.75rem', background: '#FFFFFF' }}>
              <Lock size={15} color="var(--text-light)" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)' }}
              />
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
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Signing in...
              </>
            ) : (
              <>
                <LogIn size={15} /> Sign In
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.15rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary-600)' }}>
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
