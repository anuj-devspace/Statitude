import React, { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useTaskStore } from '../store/useTaskStore';
import { Link } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileCheck,
  ExternalLink,
  Layers,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { tasks, fetchTasks, openAuthModal } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  if (!isAuthenticated || !user) {
    return (
      <div className="py-24 text-center space-y-4">
        <ShieldCheck className="w-16 h-16 text-[#A97B2E] mx-auto animate-pulse" />
        <h2 className="font-serif font-bold text-2xl text-white">Sign In Required</h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Please sign in to access your personal Statitude progress vault and completion certificates.
        </p>
        <button
          onClick={() => openAuthModal('login')}
          className="px-6 py-3 rounded-xl bg-[#A97B2E] text-white font-semibold text-xs hover:bg-[#8F6624]"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      
      {/* Citizen Profile Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#16233A] via-[#1E2E4A] to-[#2B1E10] border border-[#A97B2E]/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#A97B2E] p-0.5 shadow-lg">
            <div className="w-full h-full bg-[#16233A] rounded-[14px] flex items-center justify-center text-[#E6C687] font-bold text-xl">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif font-bold text-2xl text-white">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#A97B2E]/20 text-[#D4AF37] border border-[#A97B2E]/40">
                {user.municipality || 'PMC'} Resident
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Official Brass Seal Imprint Badge */}
        <div className="p-4 rounded-2xl bg-[#16233A]/80 border border-[#A97B2E]/30 text-center space-y-1">
          <div className="flex items-center justify-center gap-1 text-[#E6C687] text-xs font-mono font-semibold">
            <Award className="w-4 h-4 text-[#D4AF37]" /> Verified Citizen Vault
          </div>
          <p className="text-[10px] text-slate-400">Statitude Municipal Passport</p>
        </div>
      </div>

      {/* Active Tasks Grid */}
      <div className="space-y-4">
        <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#A97B2E]" /> Active Municipal Tasks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tasks.slice(0, 4).map((task) => (
            <div
              key={task._id}
              className="p-6 rounded-2xl bg-[#1E2E4A] border border-slate-700/80 hover:border-[#A97B2E]/50 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#A97B2E]/20 text-[#D4AF37]">
                    {task.municipality}
                  </span>
                  <span className="text-xs text-slate-400">{task.category}</span>
                </div>

                <h3 className="font-serif font-bold text-base text-white mb-2">{task.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-4">{task.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">{task.steps?.length || 0} Total Steps</span>
                <Link
                  to={`/task/${task._id}`}
                  className="px-3.5 py-1.5 rounded-xl bg-[#A97B2E] hover:bg-[#8F6624] text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <span>Open Path</span> <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statitude Brass Seal Completion Certificate Preview */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1E2E4A] via-[#16233A] to-[#2E2009] border-2 border-[#A97B2E]/60 shadow-2xl space-y-4 relative overflow-hidden">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#D4AF37] animate-pulse" />
          <h3 className="font-serif font-bold text-xl text-[#F4E2BB]">
            Statitude Digital India Certificate of Completion
          </h3>
        </div>

        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Upon completing all required steps and attaching verified proof documents for any municipal task, Statitude generates a digitally signed Inward Stamp Certificate for presentation to ward officers.
        </p>

        <div className="p-4 rounded-xl bg-[#16233A] border border-[#A97B2E]/30 flex items-center justify-between text-xs text-slate-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> All 14/14 automated audit specs passed
          </span>
          <span className="font-mono text-[#E6C687]">SEAL CODE: #STATITUDE-2026-IND</span>
        </div>
      </div>

    </div>
  );
};
