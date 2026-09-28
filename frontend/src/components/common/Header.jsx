import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Search, 
  MapPin, 
  CheckCircle2, 
  MessageSquareCode, 
  MessageSquareText, 
  ShieldCheck, 
  User, 
  LogOut, 
  LogIn, 
  Menu, 
  X,
  Compass
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMunicipality } from '../../context/MunicipalityContext';

export default function Header() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { selectedMunicipality, changeMunicipality } = useMunicipality();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
          <div className="brand-logo-icon">
            <Building2 size={22} />
          </div>
          <div className="brand-title">
            Statitude<span>.</span>
            <span className="brand-badge">Maharashtra</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links" style={{ display: mobileOpen ? 'none' : 'flex' }}>
          <NavLink to="/tasks" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}>
            <Search size={16} /> Explore Tasks
          </NavLink>
          
          <NavLink to="/municipality" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}>
            <MapPin size={16} /> Municipalities
          </NavLink>

          <NavLink to="/planner" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}>
            <Compass size={16} /> Route Planner
          </NavLink>

          <NavLink to="/chat" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}>
            <MessageSquareCode size={16} /> CivicBot
          </NavLink>

          <NavLink to="/feedback" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}>
            <MessageSquareText size={16} /> Feedback
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`} style={{ color: '#8b5cf6' }}>
              <ShieldCheck size={16} /> Admin
            </NavLink>
          )}
        </nav>

        {/* Municipality Quick Pill & Auth Buttons */}
        <div className="header-actions">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>City:</span>
            <select
              className="municipality-select"
              value={selectedMunicipality}
              onChange={(e) => changeMunicipality(e.target.value)}
              style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
            >
              <option value="ALL">All Cities</option>
              <option value="PMC">Pune (PMC)</option>
              <option value="BMC">Mumbai (BMC)</option>
              <option value="PCMC">Pimpri-Chinchwad (PCMC)</option>
              <option value="STATEWIDE">Statewide (Pan-MH)</option>
            </select>
          </div>

          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="badge badge-pmc" style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}>
                <User size={13} /> {user?.name || user?.email?.split('@')[0]}
              </span>
              <button 
                type="button" 
                onClick={handleLogout} 
                className="btn btn-secondary btn-sm"
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-outline btn-sm">
                <LogIn size={14} /> Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none' }} // can be shown in small breakpoint media query
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
