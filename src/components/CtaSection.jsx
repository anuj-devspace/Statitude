import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-box">
          <div className="cta-content">
            <h2 className="cta-title">Need guidance on a municipal procedure?</h2>
            <p className="cta-desc">Type your requirement above to see the official requirements, documents, and dependencies.</p>
          </div>
          <div className="cta-actions">
            <a href="#hero" className="btn btn-cta" id="ctaScrollBtn">
              <span>Start Procedure Search</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
