import React from 'react';
import { Cpu, MessageSquare, ArrowRight, Shield, FileSearch, Sparkles, GitPullRequest } from 'lucide-react';

export default function ArchitectureSection() {
  return (
    <section className="section architecture-section" id="architecture">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-tag">
            <Cpu size={14} /> End-to-End System Design
          </span>
          <h2 className="section-title">PSWB 02 Search &amp; Extraction Architecture</h2>
          <p className="section-subtitle">
            How CivicPath transforms raw municipal acts, citizen charters, and state portals into structured, verifiable roadmaps.
          </p>
        </div>

        {/* Architecture Flow Pipeline Cards */}
        <div className="arch-flow-grid">
          
          <div className="arch-card">
            <div className="arch-step-num">01</div>
            <div className="arch-icon bg-blue">
              <MessageSquare size={20} />
            </div>
            <h4 className="arch-title">Natural Task Parser</h4>
            <p className="arch-desc">Extracts civic intent, municipal location, and entity parameters. Detects missing info.</p>
          </div>

          <div className="arch-connector">
            <ArrowRight size={18} />
          </div>

          <div className="arch-card">
            <div className="arch-step-num">02</div>
            <div className="arch-icon bg-indigo">
              <Shield size={20} />
            </div>
            <h4 className="arch-title">Source Discovery</h4>
            <p className="arch-desc">Queries authentic .gov.in and municipal domains. Strictly discards blogs/unofficial guides.</p>
          </div>

          <div className="arch-connector">
            <ArrowRight size={18} />
          </div>

          <div className="arch-card">
            <div className="arch-step-num">03</div>
            <div className="arch-icon bg-cyan">
              <FileSearch size={20} />
            </div>
            <h4 className="arch-title">Official Extraction</h4>
            <p className="arch-desc">Fetches published citizen charters, RTS gazettes, application forms, and fee circulars.</p>
          </div>

          <div className="arch-connector">
            <ArrowRight size={18} />
          </div>

          <div className="arch-card">
            <div className="arch-step-num">04</div>
            <div className="arch-icon bg-purple">
              <Sparkles size={20} />
            </div>
            <h4 className="arch-title">AI Structuring &amp; Dependencies</h4>
            <p className="arch-desc">Gemini extracts documents, fees, eligibility, and establishes step-by-step dependencies.</p>
          </div>

          <div className="arch-connector">
            <ArrowRight size={18} />
          </div>

          <div className="arch-card highlight-card">
            <div className="arch-step-num">05</div>
            <div className="arch-icon bg-emerald">
              <GitPullRequest size={20} />
            </div>
            <h4 className="arch-title">Dynamic Roadmap</h4>
            <p className="arch-desc">Generates variable-length interactive roadmap with official source citations on every step.</p>
          </div>

        </div>

      </div>
    </section>
  );
}
