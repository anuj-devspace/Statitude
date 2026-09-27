import React, { useEffect } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { BrassSeal3D } from '../components/BrassSeal3D';
import { TaskCard } from '../components/TaskCard';
import {
  Search,
  Sparkles,
  MapPin,
  ShieldCheck,
  Clock,
  FileCheck2,
  CheckCircle2,
  Award,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    tasks,
    selectedMunicipality,
    setSelectedMunicipality,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    searchResults,
    executeSearch,
    fetchTasks,
    isLoadingTasks,
    isLoadingSearch,
  } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [selectedMunicipality]);

  const laymanSearchChips = [
    { label: '👶 "baby" / "born"', query: 'baby' },
    { label: '🏪 "dukan" / "store"', query: 'dukan' },
    { label: '✈️ "flight" / "abroad"', query: 'flight' },
    { label: '💼 "shop act"', query: 'shop act' },
    { label: '📜 "birth certificate"', query: 'birth certificate' },
  ];

  const handleChipClick = (q: string) => {
    setSearchQuery(q);
    executeSearch(q);
  };

  const displayedTasks = React.useMemo(() => {
    if (searchResults && searchResults.directMatches) {
      const combined = [
        ...searchResults.directMatches.map((t) => ({ ...t, matchType: 'direct' as const })),
        ...(searchResults.recommendations || []).map((t) => ({
          ...t,
          matchType: 'recommended' as const,
        })),
      ];
      return combined;
    }

    if (selectedCategory === 'ALL') return tasks;
    return tasks.filter((t) => t.category === selectedCategory);
  }, [searchResults, tasks, selectedCategory]);

  const categories = ['ALL', 'Civil Registration', 'Business & Licensing', 'Identification', 'Welfare'];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Primary Brand Hero Banner — Grounded in Design Pack */}
      <section className="relative pt-6 pb-12 overflow-hidden">
        
        {/* Concentric Ambient Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,#182842_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Brand Hero Emblem */}
          <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            
            {/* Concentric Circle Gold Logo */}
            <div className="relative w-20 h-20 rounded-full border-2 border-[#A97B2E]/60 p-1 flex items-center justify-center shadow-[0_0_40px_rgba(169,123,46,0.35)] animate-pulse">
              <div className="w-full h-full rounded-full border border-[#D4AF37]/50 bg-gradient-to-b from-[#18253A] to-[#101927] flex items-center justify-center">
                <svg className="w-10 h-10 text-[#E6C687]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 6h10" />
                  <path d="M12 6v6a3 3 0 0 1-3 3h0a3 3 0 0 0-3 3v2" />
                  <circle cx="12" cy="6" r="1" fill="currentColor" />
                </svg>
              </div>
            </div>

            {/* Main Brand Title */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              Stat<span className="text-[#D4AF37] mx-1">•</span>itude
            </h1>

            {/* Official Tagline from Design Pack */}
            <blockquote className="italic font-serif text-xl sm:text-2xl text-[#E6C687] max-w-2xl leading-relaxed tracking-wide">
              "Where rigid statutes soften into clarity — and government, patiently explained, starts to feel like grace."
            </blockquote>

            <p className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              STATITUDE — GOVERNMENT, MADE GRACEFUL • PRODUCT UI DESIGN · HOME / LANDING EXPERIENCE
            </p>

            {/* Layman Intent Search Box */}
            <div className="w-full max-w-2xl pt-4">
              <div className="relative">
                <div className="relative flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value.length >= 2) executeSearch(e.target.value);
                    }}
                    placeholder='Search task or colloquial phrase ("baby", "dukan", "flight")...'
                    className="w-full pl-12 pr-32 py-4 rounded-2xl bg-[#16233A] border-2 border-[#A97B2E]/50 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#D4AF37] shadow-2xl"
                  />
                  <button
                    onClick={() => executeSearch(searchQuery)}
                    className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white font-semibold text-xs transition-all shadow-md"
                  >
                    {isLoadingSearch ? 'Searching...' : 'Explore Path'}
                  </button>
                </div>
              </div>

              {/* Intent Suggestion Chips */}
              <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
                <span className="text-xs text-slate-400 font-mono">Try intent keywords:</span>
                {laymanSearchChips.map((chip, idx) => (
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

          </div>

          {/* 3D Brass Seal Interactive Section */}
          <div className="mt-12 max-w-xl mx-auto">
            <BrassSeal3D />
          </div>

        </div>
      </section>

      {/* Municipality & Category Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-[#16233A]/90 border border-slate-700/80 shadow-xl space-y-4">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#A97B2E]" />
              <h2 className="font-serif font-bold text-lg text-white">Select Municipal Jurisdiction</h2>
            </div>

            {/* Municipality Selector Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { code: 'ALL', label: 'All Cities' },
                { code: 'PMC', label: 'Pune (PMC)' },
                { code: 'BMC', label: 'Mumbai (BMC)' },
                { code: 'PCMC', label: 'Pimpri (PCMC)' },
                { code: 'STATEWIDE', label: 'Statewide' },
              ].map((muni) => (
                <button
                  key={muni.code}
                  onClick={() => setSelectedMunicipality(muni.code)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedMunicipality === muni.code
                      ? 'bg-gradient-to-r from-[#A97B2E] to-[#8F6624] text-white shadow-md shadow-[#A97B2E]/30 scale-105'
                      : 'bg-[#101927] text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  {muni.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="pt-4 border-t border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-mono text-slate-400 shrink-0">Categories:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-slate-700 text-[#E6C687] border border-[#A97B2E]/50'
                    : 'bg-[#101927] text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Task Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif font-bold text-2xl text-white">
              {searchResults ? `Search Results for "${searchResults.query}"` : 'Civic Tasks & Bureaucratic Paths'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {displayedTasks.length} verified step-by-step municipal visualizers
            </p>
          </div>

          {searchResults && (
            <button
              onClick={() => {
                setSearchQuery('');
                useTaskStore.setState({ searchResults: null });
              }}
              className="text-xs text-[#E6C687] hover:underline"
            >
              Clear Search
            </button>
          )}
        </div>

        {isLoadingTasks ? (
          <div className="py-20 text-center text-slate-400 font-mono text-sm">
            Loading municipal paths from database...
          </div>
        ) : displayedTasks.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#16233A]/40 border border-slate-800 p-8 space-y-3">
            <FileCheck2 className="w-12 h-12 text-slate-500 mx-auto" />
            <h3 className="font-serif font-bold text-white text-lg">No tasks found matching query</h3>
            <p className="text-xs text-slate-400">Try searching for "baby", "dukan", "passport", or select another municipality.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* The Statitude Inward Stamp Thesis Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#101927] via-[#16233A] to-[#2B1E10] border border-[#A97B2E]/40 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A97B2E]/20 text-[#E6C687] text-xs font-semibold font-mono">
              <ShieldCheck className="w-4 h-4" /> THE INWARD STAMP THESIS
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              "Digital India is the distance from the inward stamp."
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Statitude eliminates administrative anxiety by mapping every document requirement, office address, lunch hour, and fee before you step out of your home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
              <div className="p-4 rounded-xl bg-[#101927]/80 border border-slate-700/80">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="font-semibold text-white mb-1">Pre-flight Checklist</h4>
                <p className="text-slate-400 text-[11px]">Know exact required documents & stamp papers in advance.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#101927]/80 border border-slate-700/80">
                <Clock className="w-5 h-5 text-[#A97B2E] mb-2" />
                <h4 className="font-semibold text-white mb-1">Timing & Lunch Hours</h4>
                <p className="text-slate-400 text-[11px]">Verified office timings and lunch window warnings.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#101927]/80 border border-slate-700/80">
                <MapPin className="w-5 h-5 text-sky-400 mb-2" />
                <h4 className="font-semibold text-white mb-1">Direct Map Routing</h4>
                <p className="text-slate-400 text-[11px]">1-click turn-by-turn navigation between all ward offices.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
