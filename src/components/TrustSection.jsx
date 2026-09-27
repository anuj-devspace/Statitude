import React from 'react';
import { ShieldAlert, CheckCheck, GitMerge, Shield, AlertCircle } from 'lucide-react';

export default function TrustSection() {
  return (
    <section className="section trust-section" id="trust-section">
      <div className="container">
        
        <div className="trust-card">
          <div className="trust-card-inner">
            
            <div className="trust-badge-wrap">
              <span className="badge badge-blue">
                <ShieldAlert size={14} />
                Authoritative Government Information Policy
              </span>
            </div>

            <h2 className="trust-title">Verified Government Sources Only</h2>
            <p className="trust-description">
              CivicPath is engineered to ensure citizens never rely on unauthorized touts, outdated blog posts, or commercial intermediaries.
            </p>

            <div className="trust-pillars">
              <div className="trust-pillar-item">
                <div className="pillar-icon">
                  <CheckCheck size={20} />
                </div>
                <div className="pillar-text">
                  <h4>Authoritative Discovery</h4>
                  <p>Our source discovery crawler only accepts verified state, central, and municipal domains (e.g. <code>.gov.in</code>, <code>.nic.in</code>, <code>mcgm.gov.in</code>).</p>
                </div>
              </div>

              <div className="trust-pillar-item">
                <div className="pillar-icon">
                  <GitMerge size={20} />
                </div>
                <div className="pillar-text">
                  <h4>Dependency-Aware Execution</h4>
                  <p>Step-by-step milestones enforce mandatory legal dependencies (e.g. LL holding period, IOD before CC, ownership deed before mutation).</p>
                </div>
              </div>

              <div className="trust-pillar-item">
                <div className="pillar-icon">
                  <Shield size={20} />
                </div>
                <div className="pillar-text">
                  <h4>Admin Verification Gate</h4>
                  <p>Procedures pass through verification checks to ensure statutory fee accuracy and current citizen charter alignment.</p>
                </div>
              </div>
            </div>

            {/* Mandatory Accuracy Disclaimer */}
            <div className="trust-disclaimer">
              <AlertCircle size={18} className="disclaimer-icon" />
              <span>
                <strong>MANDATORY ACCURACY NOTICE:</strong> Government procedures, statutory fees, and ward boundary bylaws can change. CivicPath cites the exact official government source with every roadmap step. Citizens must always verify the latest information using the linked official government portal.
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
