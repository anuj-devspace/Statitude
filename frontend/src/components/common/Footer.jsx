import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div className="brand-logo-icon" style={{ width: '32px', height: '32px' }}>
                <Building2 size={18} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>Statitude</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '1rem' }}>
              Municipal Bureaucracy Path Visualizer. Empowering citizens across Maharashtra with verified, dependency-mapped government procedure roadmaps, official GPS addresses, and progress tracking.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-verified" style={{ fontSize: '0.72rem' }}>
                <ShieldCheck size={12} /> 100% Official Maharashtra Citizen Charters
              </span>
            </div>
          </div>

          {/* Core Visualizers */}
          <div>
            <h4 className="footer-col-title">Visualizers</h4>
            <ul className="footer-links-list">
              <li><Link to="/tasks" className="footer-link">Search Civic Roadmaps</Link></li>
              <li><Link to="/municipality" className="footer-link">Maharashtra Municipalities</Link></li>
              <li><Link to="/planner" className="footer-link">Multi-Task Route Planner</Link></li>
              <li><Link to="/chat" className="footer-link">CivicBot AI Assistant</Link></li>
            </ul>
          </div>

          {/* Municipalities */}
          <div>
            <h4 className="footer-col-title">Municipal Portals</h4>
            <ul className="footer-links-list">
              <li>
                <a href="https://punecorporation.org" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Pune (PMC) <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://portal.mcgm.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Mumbai (BMC / MCGM) <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://smartpcmc.pcmcindia.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Pimpri-Chinchwad (PCMC) <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://aaplesarkar.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Aaple Sarkar Portal <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Platform & Governance */}
          <div>
            <h4 className="footer-col-title">Governance</h4>
            <ul className="footer-links-list">
              <li><Link to="/feedback" className="footer-link">Citizen Feedback Form</Link></li>
              <li><Link to="/login" className="footer-link">Citizen Login / Portal</Link></li>
              <li><Link to="/register" className="footer-link">Register New Account</Link></li>
              <li><Link to="/admin" className="footer-link">Admin Audit Dashboard</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div>
            &copy; {currentYear} <strong>Statitude</strong>. Built for Maharashtra Municipal Innovation.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b' }}>
            <span>Made with</span> <Heart size={14} color="#ef4444" fill="#ef4444" /> <span>for Team 404 Hackathon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
