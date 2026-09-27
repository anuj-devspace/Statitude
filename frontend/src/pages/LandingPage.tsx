import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrassSeal3D } from '../components/BrassSeal3D';
import { useTaskStore } from '../store/useTaskStore';
import { useAuthStore } from '../store/useAuthStore';
import { getTranslation } from '../lib/i18n';
import {
  Search,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Layers,
  ArrowRight,
  MapPin,
  IndianRupee,
  FileText,
  AlertTriangle,
  Award,
  Zap,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, executeSearch, selectedLanguage, openAuthModal } = useTaskStore();
  const { isAuthenticated } = useAuthStore();

  const [folkloreActive, setFolkloreActive] = useState(true);
  const [clerkMouthActive, setClerkMouthActive] = useState(false);

  const t = (key: string) => getTranslation(selectedLanguage, key);

  const sampleChips = [
    { label: '👶 "baby" / "born"', query: 'baby' },
    { label: '🏪 "dukan" / "shop act"', query: 'dukan' },
    { label: '✈️ "flight" / "passport"', query: 'passport' },
    { label: '💼 "cloud kitchen in Dadar"', query: 'business' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      executeSearch(searchQuery);
      if (isAuthenticated) {
        navigate('/tasks');
      } else {
        openAuthModal('login');
      }
    }
  };

  const handleChipClick = (q: string) => {
    setSearchQuery(q);
    executeSearch(q);
    if (!isAuthenticated) {
      openAuthModal('login');
    } else {
      navigate('/tasks');
    }
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section matching uploaded design image */}
      <section className="relative pt-8 pb-12 overflow-hidden">
        
        {/* Soft Radial Ambient Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,#1A283D_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          
          {/* Concentric Circle Gold Logo Emblem */}
          <div className="relative w-24 h-24 rounded-full border-2 border-[#A97B2E]/70 p-1 flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(169,123,46,0.35)]">
            <div className="w-full h-full rounded-full border border-[#D4AF37]/50 bg-gradient-to-b from-[#18253A] to-[#101927] flex items-center justify-center">
              <svg className="w-12 h-12 text-[#E6C687]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 6h10" />
                <path d="M12 6v6a3 3 0 0 1-3 3h0a3 3 0 0 0-3 3v2" />
                <circle cx="12" cy="6" r="1" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            Stat<span className="text-[#D4AF37] mx-1">•</span>itude
          </h1>

          {/* Tagline matching uploaded image */}
          <blockquote className="italic font-serif text-xl sm:text-2xl text-[#E6C687] max-w-3xl mx-auto leading-relaxed tracking-wide">
            {t('tagline')}
          </blockquote>

          <p className="text-xs font-mono tracking-widest text-slate-400 uppercase">
            PRODUCT UI DESIGN · HOME / LANDING EXPERIENCE
          </p>

          {/* Natural Language Civic Command Bar */}
          <div className="w-full max-w-2xl mx-auto pt-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-12 pr-36 py-4 rounded-2xl bg-[#16233A] border-2 border-[#A97B2E]/60 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#D4AF37] shadow-2xl"
                />
                <button
                  type="submit"
                  className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white font-semibold text-xs transition-all shadow-md"
                >
                  {t('explorePath')}
                </button>
              </div>
            </form>

            {/* Intent Suggestion Chips */}
            <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400 font-mono">Sample Intent Chips:</span>
              {sampleChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip.query)}
                  className="px-3 py-1 rounded-lg bg-[#16233A] hover:bg-slate-800 border border-slate-700/80 text-xs text-slate-300 hover:text-[#E6C687] transition-all hover:scale-105"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Brass Seal Hover & Stamp Canvas */}
          <div className="pt-8 max-w-xl mx-auto">
            <BrassSeal3D />
          </div>

        </div>
      </section>

      {/* Feature Showcase Grid: DAKPATH / Statitude Unique Winning Ideas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-mono uppercase text-[#A97B2E] tracking-widest font-semibold">
            CIVIC OS FEATURES & THESIS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Architecture of Indian Bureaucracy, Decoded
          </h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Statitude models time as an edge, unwritten ward folklore, and remaining path constraints so citizens never waste a Tuesday.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: True Cost of the Path */}
          <div className="p-6 rounded-2xl bg-[#16233A] border border-slate-700/80 hover:border-[#A97B2E]/60 transition-all space-y-3 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-[#A97B2E]/20 text-[#D4AF37] flex items-center justify-center">
              <IndianRupee className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-white">True Cost Economics</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every civic path computes 3 real numbers: official fee (₹), estimated out-of-pocket (xerox, notary, travel), and hours of life saved.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs font-mono text-emerald-400 border-t border-slate-800">
              <span>Official: ₹500</span>
              <span>•</span>
              <span>Extras: ~₹250</span>
              <span>•</span>
              <span>Saved: ~9 hrs</span>
            </div>
          </div>

          {/* Card 2: Desk Folklore Overlay */}
          <div className="p-6 rounded-2xl bg-[#16233A] border border-slate-700/80 hover:border-[#A97B2E]/60 transition-all space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <button
                onClick={() => setFolkloreActive(!folkloreActive)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border ${
                  folkloreActive
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {folkloreActive ? t('folkloreToggleOn') : t('folkloreToggleOff')}
              </button>
            </div>
            <h3 className="font-serif font-bold text-lg text-white">Desk Folklore Overlay</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Admits government as it is practiced, not as advertised. Visually dashed nodes highlight unwritten ward requirements.
            </p>
            {folkloreActive && (
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-dashed border-amber-500/40 text-[11px] text-amber-200">
                ⚡ <em>"G-South Ward asks for an extra electricity bill xerox at Window 3."</em>
              </div>
            )}
          </div>

          {/* Card 3: The Clerk's Mouth */}
          <div className="p-6 rounded-2xl bg-[#16233A] border border-slate-700/80 hover:border-[#A97B2E]/60 transition-all space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <button
                onClick={() => setClerkMouthActive(!clerkMouthActive)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border ${
                  clerkMouthActive
                    ? 'bg-sky-500/20 text-sky-400 border-sky-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {clerkMouthActive ? t('windowLanguageOn') : t('portalLanguageOn')}
              </button>
            </div>
            <h3 className="font-serif font-bold text-lg text-white">The Clerk's Mouth</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Translates official portal legalese into real window instructions so you know what to say at the counter.
            </p>
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-[11px] text-sky-200">
              {clerkMouthActive
                ? '🗣️ "Token 47, two xerox of both sides, no lamination, owner must come after lunch."'
                : '📜 "Submit Form A along with registered lease agreement."'}
            </div>
          </div>

        </div>
      </section>

      {/* Styled Banner matching uploaded image 3 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#101927] via-[#16233A] to-[#2E2009] border border-[#A97B2E]/50 p-8 sm:p-12 shadow-2xl space-y-6">
          
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A97B2E]/20 text-[#E6C687] text-xs font-semibold font-mono">
              <ShieldCheck className="w-4 h-4" /> THE INWARD STAMP THESIS
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              {t('inwardThesisQuote')}
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Statitude eliminates administrative anxiety by mapping every document requirement, office address, lunch hour, and fee before you step out of your home.
            </p>
          </div>

          {/* 3 Styled Info Boxes with exact font size and padding matching image 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            <div className="p-5 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-white">{t('preflightChecklist')}</h4>
              <p className="text-xs text-slate-400 leading-normal">{t('preflightDesc')}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-[#A97B2E]/20 text-[#D4AF37] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-white">{t('timingWarning')}</h4>
              <p className="text-xs text-slate-400 leading-normal">{t('timingDesc')}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-white">{t('directMapRouting')}</h4>
              <p className="text-xs text-slate-400 leading-normal">{t('directMapDesc')}</p>
            </div>

          </div>

          {/* CTA Footer inside banner */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-400 font-mono">
              Ready to navigate your civic path with 100% clarity?
            </span>
            <button
              onClick={() => {
                if (isAuthenticated) navigate('/tasks');
                else openAuthModal('register');
              }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white text-xs font-semibold shadow-lg shadow-[#A97B2E]/20 flex items-center gap-2 transition-transform hover:scale-105"
            >
              <span>{isAuthenticated ? 'Open Living Civic Files' : 'Get Started Free'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
