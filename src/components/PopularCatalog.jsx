import React from 'react';
import { Grid, Briefcase, Baby, Home, Hammer, Droplet, Car, Clock, FileCheck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function PopularCatalog({ onSelectTask }) {
  const catalogItems = [
    {
      id: 'business',
      badge: 'Commercial · 5 Steps',
      iconClass: 'bg-blue',
      icon: Briefcase,
      title: 'Shop & Establishment (Gumasta)',
      desc: 'Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act intimation & registration.',
      query: 'I want to register a small business in Mumbai',
      sla: '3–5 Days SLA',
      form: 'Form-A Required',
      portal: 'Aaple Sarkar'
    },
    {
      id: 'birth',
      badge: 'Vital Records · 3 Steps',
      iconClass: 'bg-emerald',
      icon: Baby,
      title: 'Birth Certificate (CRS)',
      desc: 'Civil Registration System (CRS) statutory procedure under Registration of Births and Deaths Act (RBD Act).',
      query: 'I need a birth certificate in Mumbai',
      sla: '2–5 Days SLA',
      form: 'Form 1 Report',
      portal: 'CRS ORGI (.gov.in)'
    },
    {
      id: 'property',
      badge: 'Revenue · 3 Steps',
      iconClass: 'bg-amber',
      icon: Home,
      title: 'Property Tax & Mutation (Form VIII)',
      desc: 'Municipal Corporation property ledger assessment, registered title transfer mutation, and digital receipt generation.',
      query: 'I want to pay property tax in Mumbai',
      sla: 'Instant / 7 Days',
      form: 'Index-II / Deed',
      portal: 'Municipal Revenue'
    },
    {
      id: 'building',
      badge: 'Urban Planning · 6 Steps',
      iconClass: 'bg-indigo',
      icon: Hammer,
      title: 'Building Plan Sanction (OBPS)',
      desc: 'UDCPR architectural sanction workflow: Zoning check, Pre-DCR CAD scrutiny, Fire/Traffic NOC, IOD, and Commencement (CC).',
      query: 'I need building permission in Mumbai',
      sla: '15–30 Days SLA',
      form: 'Pre-DCR Layers',
      portal: 'OBPS (.gov.in)'
    },
    {
      id: 'water',
      badge: 'Utilities · 4 Steps',
      iconClass: 'bg-cyan',
      icon: Droplet,
      title: 'New Water Connection',
      desc: 'Hydraulic feasibility assessment, licensed plumber diagram submission, trenching sanction, and Consumer Code (CCN) issuance.',
      query: 'I need a water connection in Mumbai',
      sla: '7–14 Days SLA',
      form: 'Form W-1 Scheme',
      portal: 'Hydraulic Dept'
    },
    {
      id: 'driving',
      badge: 'Transport · 4 Steps',
      iconClass: 'bg-purple',
      icon: Car,
      title: 'Permanent Driving License (Sarathi)',
      desc: "Motor Vehicles Act procedure: Learner's License prerequisite, 30-day waiting dependency, slot booking & DigiLocker DL.",
      query: 'I want to renew my driving licence in Delhi',
      sla: '30 Days Post-LL',
      form: 'Form 4 / LL',
      portal: 'Parivahan (.gov.in)'
    }
  ];

  return (
    <section className="section popular-section" id="popular-tasks">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-tag">
            <Grid size={14} /> Municipal Catalog
          </span>
          <h2 className="section-title">Popular Official Procedures</h2>
          <p className="section-subtitle">
            Click any procedure to inspect its real government steps, document checklists, statutory fees, and verified portal citations.
          </p>
        </div>

        <div className="tasks-grid" id="tasksGrid">
          {catalogItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="task-card"
                data-task={item.title}
                tabIndex={0}
                onClick={() => onSelectTask(item.query)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTask(item.query);
                  }
                }}
              >
                <div className="task-card-badge">{item.badge}</div>
                <div className={`task-icon-box ${item.iconClass}`}>
                  <Icon size={22} />
                </div>
                <h3 className="task-card-title">{item.title}</h3>
                <p className="task-card-desc">{item.desc}</p>
                <div className="task-meta">
                  <span className="meta-tag">
                    <Clock size={13} /> {item.sla}
                  </span>
                  <span className="meta-tag">
                    <FileCheck size={13} /> {item.form}
                  </span>
                  <span className="meta-tag">
                    <ShieldCheck size={13} /> {item.portal}
                  </span>
                </div>
                <div className="task-card-action">
                  <span className="action-link">
                    View Official Roadmap <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
