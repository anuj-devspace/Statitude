import React from 'react';
import { Landmark, MapPin, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenAdmin, onOpenApiConfig, onOpenPrivacy, onOpenTerms }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-grid">
          
          {/* Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <div className="logo-icon-wrap small">
                <Landmark size={16} />
              </div>
              <span className="footer-brand-title">Civic<span className="accent-text">Path</span></span>
            </div>
            <p className="footer-motto">
              Municipal Bureaucracy Path Visualizer. Converting fragmented public procedures into structured, verified visual roadmaps.
            </p>
            <div className="footer-tag-wrap">
              <span className="footer-badge">PSWB 02 · Civic Tech Innovation</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Visualizer Navigation</h4>
            <ul className="footer-links">
              <li><a href="#hero" id="footerLinkHome">Home</a></li>
              <li><a href="#roadmap-preview" id="footerLinkRoadmap">Roadmap Engine</a></li>
              <li><a href="#architecture" id="footerLinkArch">System Architecture</a></li>
              <li><a href="#popular-tasks" id="footerLinkPopularTasks">Procedures Catalog</a></li>
            </ul>
          </div>

          {/* Admin & Developer Tools */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Platform Governance</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                  onClick={onOpenAdmin}
                  id="footerLinkAdmin"
                >
                  Admin Source Review
                </button>
              </li>
              <li>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                  onClick={onOpenApiConfig}
                  id="footerLinkApi"
                >
                  Gemini AI Configuration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                  onClick={onOpenPrivacy}
                  id="footerLinkPrivacy"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left' }}
                  onClick={onOpenTerms}
                  id="footerLinkTerms"
                >
                  Official Source Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Supported Municipalities */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Indexed Municipalities</h4>
            <ul className="footer-links">
              <li><span className="city-badge"><MapPin size={12} /> Mumbai (BMC / MCGM)</span></li>
              <li><span className="city-badge"><MapPin size={12} /> Pune (PMC / PCMC)</span></li>
              <li><span className="city-badge"><MapPin size={12} /> Delhi (MCD / NDMC)</span></li>
              <li><span className="city-badge"><MapPin size={12} /> Bengaluru (BBMP)</span></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; <span id="currentYear">{currentYear}</span> CivicPath. Built for Municipal Bureaucracy Path Visualizer (PSWB 02).
          </p>
          <div className="footer-bottom-links">
            <a href="#hero" className="back-to-top" id="backToTopBtn">
              <span>Back to top</span>
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
