import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, IndianRupee, Layers, ArrowRight, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import type { CivicTask } from '../types';
import { formatRupees, formatDuration } from '../lib/utils';
import { useTaskStore } from '../store/useTaskStore';
import { getTranslation } from '../lib/i18n';

interface TaskCardProps {
  task: CivicTask;
  matchType?: 'direct' | 'recommended';
  matchReason?: string;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, matchType, matchReason }) => {
  const { selectedLanguage } = useTaskStore();
  const t = (k: string) => getTranslation(selectedLanguage, k);

  const isRecommended = matchType === 'recommended' || task.matchType === 'recommended';
  const reasonText = matchReason || task.matchReason;

  const totalCost = task.steps?.reduce((acc, step) => acc + (step.estimatedCostInRupees ?? step.estimatedCost ?? 0), 0) || 0;
  const totalDays = task.steps?.reduce((acc, step) => acc + (step.estimatedDays || 1), 0) || 1;

  const municipalityColors: Record<string, string> = {
    PMC: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    BMC: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    PCMC: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    STATEWIDE: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };

  const badgeStyle = municipalityColors[task.municipality] || 'bg-slate-700 text-slate-300 border-slate-600';

  return (
    <div className="group relative rounded-2xl bg-[#1E2E4A]/90 border border-slate-700/80 hover:border-[#A97B2E]/60 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(169,123,46,0.15)] hover:-translate-y-1">
      
      {/* Top Header & Badges */}
      <div>
        {/* Recommended Layman Intent Callout */}
        {isRecommended && reasonText && (
          <div className="mb-3 px-3 py-1.5 rounded-lg bg-[#A97B2E]/15 border border-[#A97B2E]/40 text-[#E6C687] text-xs font-medium flex items-center gap-1.5 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{reasonText}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border ${badgeStyle}`}>
            {task.municipality}
          </span>
          <span className="text-xs text-slate-400 font-medium px-2.5 py-0.5 rounded bg-slate-800/80 border border-slate-700">
            {task.category}
          </span>
        </div>

        {/* Task Title */}
        <h3 className="text-lg font-serif font-bold text-white group-hover:text-[#E6C687] transition-colors leading-snug line-clamp-2 mb-2">
          {task.title}
        </h3>

        {/* Task Summary Description */}
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
          {task.description || 'Step-by-step municipal procedure visualizer with office locations, document requirements, and verification steps.'}
        </p>
      </div>

      {/* Metrics Row */}
      <div>
        <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-[#16233A] border border-slate-800 text-xs mb-4">
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">{t('steps')}</span>
            <div className="flex items-center gap-1 text-slate-200 font-semibold mt-0.5">
              <Layers className="w-3.5 h-3.5 text-[#A97B2E]" />
              <span>{task.steps?.length || 0}</span>
            </div>
          </div>

          <div className="flex flex-col items-center text-center border-x border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">{t('estTime')}</span>
            <div className="flex items-center gap-1 text-slate-200 font-semibold mt-0.5">
              <Clock className="w-3.5 h-3.5 text-[#A97B2E]" />
              <span>{formatDuration(totalDays)}</span>
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">{t('fee')}</span>
            <div className="flex items-center gap-1 text-slate-200 font-semibold mt-0.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>{formatRupees(totalCost)}</span>
            </div>
          </div>
        </div>

        {/* Footer Action Button */}
        <Link
          to={`/task/${task._id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#16233A] to-[#1E2E4A] hover:from-[#A97B2E] hover:to-[#8F6624] text-slate-200 hover:text-white font-medium text-xs flex items-center justify-between border border-[#A97B2E]/30 hover:border-[#A97B2E] transition-all duration-300 shadow-sm"
        >
          <span className="font-semibold tracking-wide">{t('viewPath')}</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
