/**
 * mockMunicipalities.js — Seeded municipalities metadata matching GET /api/tasks/meta/municipalities
 */

export const MOCK_MUNICIPALITIES = [
  {
    code: 'PMC',
    name: 'Pune Municipal Corporation',
    city: 'Pune',
    state: 'Maharashtra',
    taskCount: 2,
    badge: 'PMC',
    tagline: 'Cultural Capital & Oxford of the East',
    headquarters: 'PMC Main Building, Shivajinagar, Pune 411005',
    portalUrl: 'https://punecorporation.org',
    popularServices: ['Shop Act & Udyam', 'Birth Certificate', 'Property Tax NOC'],
    accentColor: '#3B82F6'
  },
  {
    code: 'BMC',
    name: 'Brihanmumbai Municipal Corporation',
    city: 'Mumbai',
    state: 'Maharashtra',
    taskCount: 2,
    badge: 'MCGM / BMC',
    tagline: 'Financial Capital of India',
    headquarters: 'BMC HQ, Mahapalika Marg, Fort, Mumbai 400001',
    portalUrl: 'https://portal.mcgm.gov.in',
    popularServices: ['Gumasta License (Form A/B)', 'Birth Certificate', 'Water Connection'],
    accentColor: '#10B981'
  },
  {
    code: 'PCMC',
    name: 'Pimpri Chinchwad Municipal Corporation',
    city: 'Pimpri-Chinchwad',
    state: 'Maharashtra',
    taskCount: 1,
    badge: 'PCMC',
    tagline: 'Industrial & Automobile Hub',
    headquarters: 'PCMC Main Bhavan, Mumbai-Pune Highway, Pimpri, Pune 411018',
    portalUrl: 'https://smartpcmc.pcmcindia.gov.in',
    popularServices: ['Trade & Business License', 'Property Assessment', 'Zonal Clearance'],
    accentColor: '#8B5CF6'
  },
  {
    code: 'STATEWIDE',
    name: 'Statewide / Central Civic Services',
    city: 'Maharashtra (All Cities)',
    state: 'Maharashtra',
    taskCount: 1,
    badge: 'State / Central',
    tagline: 'Pan-Maharashtra Citizen Portals',
    headquarters: 'Mantralaya, Nariman Point, Mumbai / Ministry of External Affairs',
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in',
    popularServices: ['Passport Seva (Fresh Issue)', 'Aaple Sarkar', 'Parivahan Sarathi'],
    accentColor: '#F59E0B'
  }
];
