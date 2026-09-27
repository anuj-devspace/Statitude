import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  MapPin,
  Globe,
  LogOut,
  Route,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useTaskStore } from '../store/useTaskStore';
import { getTranslation } from '../lib/i18n';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const {
    selectedMunicipality,
    setSelectedMunicipality,
    selectedLanguage,
    setSelectedLanguage,
    searchQuery,
    setSearchQuery,
    executeSearch,
    openAuthModal,
    openRouteModal,
    fetchMunicipalities,
  } = useTaskStore();

  const t = (key: string) => getTranslation(selectedLanguage, key);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchMunicipalities();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      executeSearch(searchQuery);
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  };

  const municipalityOptions = [
    { code: 'ALL', label: 'All Municipalities' },
    { code: 'PMC', label: 'PMC (Pune)' },
    { code: 'BMC', label: 'BMC (Mumbai)' },
    { code: 'PCMC', label: 'PCMC (Pimpri)' },
    { code: 'STATEWIDE', label: 'Statewide Maharashtra' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#101927]/95 backdrop-blur-md border-b border-[#A97B2E]/25 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo Brand matching uploaded image */}
          <Link to="/" className="flex items-center gap-3.5 group shrink-0">
            {/* Concentric Gold Ring Emblem */}
            <div className="relative w-12 h-12 rounded-full border-2 border-[#A97B2E]/70 p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(169,123,46,0.3)] group-hover:border-[#D4AF37] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-all duration-300">
              <div className="w-full h-full rounded-full border border-[#D4AF37]/40 bg-gradient-to-b from-[#18253A] to-[#101927] flex items-center justify-center">
                {/* Stylized Statitude emblem mark */}
                <svg className="w-6 h-6 text-[#E6C687] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 6h10" />
                  <path d="M12 6v6a3 3 0 0 1-3 3h0a3 3 0 0 0-3 3v2" />
                  <circle cx="12" cy="6" r="1" fill="currentColor" />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-[#E6C687] transition-colors">
                  Stat<span className="text-[#D4AF37] mx-0.5">•</span>itude
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans tracking-wide">
                Government, made graceful
              </p>
            </div>
          </Link>

          {/* Search Bar - Quick Intent Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md items-center relative"
          >
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.length >= 2) {
                    executeSearch(e.target.value);
                  }
                }}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-[#16233A] border border-slate-700/80 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#A97B2E] transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg bg-[#A97B2E] hover:bg-[#8F6624] text-white text-xs font-semibold transition-colors"
              >
                {t('explorePath')}
              </button>
            </div>
          </form>

          {/* Right Action Menu */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Municipality Selector Dropdown */}
            <div className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#16233A] border border-slate-700 text-xs text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#A97B2E]" />
              <select
                value={selectedMunicipality}
                onChange={(e) => setSelectedMunicipality(e.target.value)}
                className="bg-transparent text-slate-200 focus:outline-none cursor-pointer font-medium"
              >
                {municipalityOptions.map((opt) => (
                  <option key={opt.code} value={opt.code} className="bg-[#101927] text-white">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Selector */}
            <div className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#16233A] border border-slate-700 text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-[#A97B2E]" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value as any)}
                className="bg-transparent text-slate-200 focus:outline-none cursor-pointer font-medium"
              >
                <option value="English" className="bg-[#101927] text-white">EN - English</option>
                <option value="Hindi" className="bg-[#101927] text-white">HI - हिंदी</option>
                <option value="Marathi" className="bg-[#101927] text-white">MR - मराठी</option>
              </select>
            </div>

            {/* Multi-Task Route Builder Action */}
            <button
              onClick={openRouteModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-[#E6C687] border border-[#A97B2E]/30 text-xs font-semibold transition-all shadow-sm"
              title="Connect multiple municipal tasks into a single Google Maps route"
            >
              <Route className="w-4 h-4 text-[#A97B2E]" />
              <span>{t('multiTaskRoute')}</span>
            </button>

            {/* Auth Buttons or User Profile */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#16233A] hover:bg-slate-800 border border-[#A97B2E]/40 text-xs text-white font-medium transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#A97B2E]" />
                  <span>{user.name ? user.name.split(' ')[0] : 'Citizen'}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 rounded-xl hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  {t('signIn')}
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white text-xs font-semibold shadow-md shadow-[#A97B2E]/20 transition-all hover:scale-105"
                >
                  {t('getStarted')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#16233A] text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#101927] border-b border-slate-800 px-4 pt-2 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#16233A] border border-slate-700 text-white text-sm"
            />
          </form>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between py-2 text-sm text-slate-300">
              <span>Municipality:</span>
              <select
                value={selectedMunicipality}
                onChange={(e) => setSelectedMunicipality(e.target.value)}
                className="bg-[#16233A] text-white px-3 py-1 rounded-lg border border-slate-700 text-xs"
              >
                {municipalityOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>{opt.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openRouteModal();
              }}
              className="w-full py-2.5 rounded-xl bg-[#16233A] text-[#E6C687] text-xs font-medium flex items-center justify-center gap-2"
            >
              <Route className="w-4 h-4" /> Multi-Task Route Builder
            </button>

            {isAuthenticated ? (
              <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#A97B2E] text-white text-center text-xs font-semibold"
                >
                  My Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-800 text-red-400 text-center text-xs font-medium"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-medium"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    openAuthModal('register');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#A97B2E] text-white text-xs font-semibold"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
