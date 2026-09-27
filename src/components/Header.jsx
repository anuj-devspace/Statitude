import React, { useState } from 'react';
import { Landmark, ShieldCheck, Sliders, ArrowRight, Menu, X } from 'lucide-react';

export default function Header({ onOpenAdmin, onOpenApiConfig, onOpenMyTasks, completedCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header" id="mainHeader">
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#hero" className="brand-logo" id="navLogo">
          <div className="logo-icon-wrap">
            <Landmark size={20} />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">Civic<span className="accent-text">Path</span></span>
            <span className="logo-subtitle">OFFICIAL CIVIC ROADMAPS</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`} id="navMenu">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#hero" className="nav-link active" id="navHome" onClick={() => setMobileMenuOpen(false)}>Home</a>
            </li>
            <li className="nav-item">
              <a href="#roadmap-preview" className="nav-link" id="navRoadmapPreview" onClick={() => setMobileMenuOpen(false)}>Roadmap Visualizer</a>
            </li>
            <li className="nav-item">
              <a href="#architecture" className="nav-link" id="navArchitecture" onClick={() => setMobileMenuOpen(false)}>AI Architecture</a>
            </li>
            <li className="nav-item">
              <a href="#popular-tasks" className="nav-link" id="navPopularTasks" onClick={() => setMobileMenuOpen(false)}>Catalog</a>
            </li>
            <li className="nav-item">
              <a href="#trust-section" className="nav-link" id="navTrust" onClick={() => setMobileMenuOpen(false)}>Source Policy</a>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="nav-link"
                id="navMyTasksBtn"
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMyTasks();
                }}
              >
                My Progress <span className="badge-counter" id="progressCountBadge">{completedCount}</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Header Action Buttons */}
        <div className="header-actions">

          {/* Admin Verification Modal Trigger */}
          <button
            type="button"
            className="btn btn-outline"
            id="headerAdminBtn"
            title="Inspect government source verification and step approvals"
            onClick={onOpenAdmin}
          >
            <ShieldCheck size={16} />
            <span>Admin Review</span>
          </button>

          {/* AI / Gemini Settings Trigger */}
          <button
            type="button"
            className="btn btn-outline"
            id="headerApiBtn"
            title="Configure Gemini AI or switch modes"
            onClick={onOpenApiConfig}
          >
            <Sliders size={16} />
            <span>AI Config</span>
          </button>

          <a href="#hero" className="btn btn-primary" id="getStartedBtn">
            <span>Find My Path</span>
            <ArrowRight size={16} />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="mobile-toggle"
            id="mobileToggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
