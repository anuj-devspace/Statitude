import React, { useEffect } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { TaskCard } from '../components/TaskCard';
import { getTranslation } from '../lib/i18n';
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
    selectedLanguage,
    searchQuery,
    setSearchQuery,
    searchResults,
    executeSearch,
    fetchTasks,
    isLoadingTasks,
    isLoadingSearch,
  } = useTaskStore();

  const t = (key: string) => getTranslation(selectedLanguage, key);

  useEffect(() => {
    fetchTasks();
  }, [selectedMunicipality]);

  const laymanSearchChips = [
    { label: '👶 "baby" / "born"', query: 'baby' },
    { label: '🏪 "dukan" / "store"', query: 'dukan' },
    { label: '✈️ "flight" / "passport"', query: 'passport' },
    { label: '💼 "shop act" / "gumasta"', query: 'shop act' },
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

  const categories = ['ALL', 'Civil Registration', 'Business & Commerce', 'Business & Licensing', 'Identification', 'Welfare'];

  return (
    <div className="space-y-12 pb-16">
      
      {/* Primary Brand Hero Header (Stamp Removed as requested for logged-in / catalog experience) */}
      <section className="relative pt-4 pb-8 overflow-hidden">
        
        {/* Concentric Ambient Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,#182842_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col items-center text-center space-y-5 max-w-4xl mx-auto">
            
            {/* Concentric Circle Gold Logo Emblem */}
            <div className="relative w-16 h-16 rounded-full border-2 border-[#A97B2E]/60 p-1 flex items-center justify-center shadow-[0_0_30px_rgba(169,123,46,0.35)]">
              <div className="w-full h-full rounded-full border border-[#D4AF37]/50 bg-gradient-to-b from-[#18253A] to-[#101927] flex items-center justify-center">
                <svg className="w-8 h-8 text-[#E6C687]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 6h10" />
                  <path d="M12 6v6a3 3 0 0 1-3 3h0a3 3 0 0 0-3 3v2" />
                  <circle cx="12" cy="6" r="1" fill="currentColor" />
                </svg>
              </div>
            </div>

            {/* Main Brand Title */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Stat<span className="text-[#D4AF37] mx-1">•</span>itude
            </h1>

            {/* Multilingual Tagline */}
            <blockquote className="italic font-serif text-lg sm:text-xl text-[#E6C687] max-w-2xl leading-relaxed tracking-wide">
              {t('tagline')}
            </blockquote>

            <p className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              {t('subtagline')}
            </p>

            {/* Layman Intent Search Box */}
            <div className="w-full max-w-2xl pt-2">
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
                    placeholder={t('searchPlaceholder')}
                    className="w-full pl-12 pr-32 py-4 rounded-2xl bg-[#16233A] border-2 border-[#A97B2E]/50 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#D4AF37] shadow-2xl transition-all"
                  />
                  <button
                    onClick={() => executeSearch(searchQuery)}
                    className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white font-semibold text-xs transition-all shadow-md"
                  >
                    {isLoadingSearch ? '...' : t('explorePath')}
                  </button>
                </div>
              </div>

              {/* Intent Suggestion Chips */}
              <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
                <span className="text-xs text-slate-400 font-mono">{t('tryIntentKeywords')}</span>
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

        </div>
      </section>

      {/* Municipality & Category Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-[#16233A]/90 border border-slate-700/80 shadow-xl space-y-4">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#A97B2E]" />
              <h2 className="font-serif font-bold text-lg text-white">{t('selectMunicipality')}</h2>
            </div>

            {/* Municipality Selector Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { code: 'ALL', label: t('allCities') },
                { code: 'PMC', label: 'Pune (PMC)' },
                { code: 'BMC', label: 'Mumbai (BMC)' },
                { code: 'PCMC', label: 'Pimpri (PCMC)' },
                { code: 'STATEWIDE', label: 'Statewide Maharashtra' },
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
            <span className="text-xs font-mono text-slate-400 shrink-0">{t('categories')}:</span>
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
              {searchResults ? `${t('civicTasksTitle')} ("${searchResults.query}")` : t('civicTasksTitle')}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {displayedTasks.length} {t('showingVerified')}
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
              {t('clearSearch')}
            </button>
          )}
        </div>

        {isLoadingTasks ? (
          <div className="py-20 text-center text-slate-400 font-mono text-sm">
            {t('loadingPaths')}
          </div>
        ) : displayedTasks.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#16233A]/40 border border-slate-800 p-8 space-y-3">
            <FileCheck2 className="w-12 h-12 text-slate-500 mx-auto" />
            <h3 className="font-serif font-bold text-white text-lg">{t('noTasksFound')}</h3>
            <p className="text-xs text-slate-400">{t('trySearchTip')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* The Statitude Inward Stamp Thesis Banner — Exactly styled to match 3rd image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#101927] via-[#16233A] to-[#251B10] border border-[#A97B2E]/40 p-8 sm:p-12 shadow-2xl relative overflow-hidden space-y-6">
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A97B2E]/20 text-[#E6C687] text-xs font-semibold font-mono tracking-wider">
              <ShieldCheck className="w-4 h-4" /> THE INWARD STAMP THESIS
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {t('inwardThesisQuote')}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {t('inwardThesisDesc')}
            </p>
          </div>

          {/* 3 Prominent Info Boxes with generous padding & readable font sizing (Matching uploaded image) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            
            <div className="p-6 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2.5 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-base font-serif">{t('preflightChecklist')}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{t('preflightDesc')}</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2.5 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-7 h-7 rounded-full bg-[#A97B2E]/20 text-[#D4AF37] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-base font-serif">{t('timingWarning')}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{t('timingDesc')}</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101927]/90 border border-slate-700/80 space-y-2.5 hover:border-[#A97B2E]/50 transition-colors">
              <div className="w-7 h-7 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-base font-serif">{t('directMapRouting')}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{t('directMapDesc')}</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
