import React from 'react';
import { ShieldCheck, Heart, ExternalLink, MapPin, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121C2E] border-t border-slate-800 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#A97B2E] p-0.5 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-serif text-xl font-bold text-white">Statitude</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed text-xs">
              Statitude is the calm, transparent mindset you enter when complex municipal regulations are laid out with zero ambiguity. Every office stop, required document, and fee is mapped before you leave your house.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#E6C687] font-mono">
              <Award className="w-3.5 h-3.5" />
              <span>Digital India Inward Stamp Visualizer • Built for Team 404 Hackathon</span>
            </div>
          </div>

          {/* Municipalities Covered */}
          <div>
            <h4 className="font-serif font-bold text-white mb-3 text-sm">Supported Municipalities</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <MapPin className="w-3 h-3 text-[#A97B2E]" /> PMC — Pune Municipal Corporation
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <MapPin className="w-3 h-3 text-[#A97B2E]" /> BMC — Brihanmumbai Corporation
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <MapPin className="w-3 h-3 text-[#A97B2E]" /> PCMC — Pimpri-Chinchwad Corp
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <MapPin className="w-3 h-3 text-[#A97B2E]" /> Statewide Maharashtra Services
              </li>
            </ul>
          </div>

          {/* Official Portals */}
          <div>
            <h4 className="font-serif font-bold text-white mb-3 text-sm">Official Portals</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://aaplesarkar.maharashtra.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  Aaple Sarkar Maharashtra <ExternalLink className="w-3 h-3 text-[#A97B2E]" />
                </a>
              </li>
              <li>
                <a
                  href="https://pmc.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  Pune Municipal Corporation <ExternalLink className="w-3 h-3 text-[#A97B2E]" />
                </a>
              </li>
              <li>
                <a
                  href="https://portal.mcgm.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  BMC Portal Mumbai <ExternalLink className="w-3 h-3 text-[#A97B2E]" />
                </a>
              </li>
              <li>
                <a
                  href="https://udyamregistration.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  Udyam MSME Portal <ExternalLink className="w-3 h-3 text-[#A97B2E]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Statitude. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for Citizens of India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
