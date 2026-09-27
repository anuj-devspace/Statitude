import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTaskStore } from '../store/useTaskStore';
import { DependencyGraph } from '../components/DependencyGraph';
import { StepCard } from '../components/StepCard';
import { api } from '../lib/api';
import { getTranslation } from '../lib/i18n';
import type { TaskRoute } from '../types';
import {
  ArrowLeft,
  Navigation,
  Bot,
  Clock,
  IndianRupee,
  Layers,
  CheckCircle2,
  MapPin,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { formatRupees, formatDuration } from '../lib/utils';

export const TaskDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    currentTask,
    fetchTaskDetail,
    isLoadingTaskDetail,
    userProgress,
    markStepCompleted,
    toggleChat,
    openProofUpload,
    openFeedbackModal,
    selectedLanguage,
  } = useTaskStore();

  const t = (k: string) => getTranslation(selectedLanguage, k);

  const [activeTab, setActiveTab] = useState<'graph' | 'list'>('graph');
  const [taskRoute, setTaskRoute] = useState<TaskRoute | null>(null);

  useEffect(() => {
    if (id) {
      fetchTaskDetail(id);
      api.getTaskMapRoute(id).then(setTaskRoute).catch(console.error);
    }
  }, [id]);

  if (isLoadingTaskDetail || !currentTask) {
    return (
      <div className="py-32 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-[#A97B2E] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-mono text-slate-400">Loading municipal dependency graph...</p>
      </div>
    );
  }

  const completedSteps = userProgress?.completedSteps || [];
  const completedCount = completedSteps.length;
  const totalSteps = currentTask.steps?.length || 0;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const totalCost = currentTask.steps?.reduce((acc, step) => acc + (step.estimatedCostInRupees ?? step.estimatedCost ?? 0), 0) || 0;
  const totalDays = currentTask.steps?.reduce((acc, step) => acc + (step.estimatedDays || 1), 0) || 1;

  const handleMarkComplete = async (stepId: string) => {
    if (id) {
      await markStepCompleted(id, stepId);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Back Button */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-[#E6C687] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Back to Task Catalog</span>
        </Link>
      </div>

      {/* Task Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#16233A] via-[#1E2E4A] to-[#241D12] border border-[#A97B2E]/40 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#A97B2E]/20 text-[#D4AF37] border border-[#A97B2E]/40">
                {currentTask.municipality} Jurisdiction
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                {currentTask.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Audit 2026
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              {currentTask.title}
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {currentTask.description ||
                'Visual municipal process guide outlining office stops, required documents, timing rules, and sequential dependencies.'}
            </p>

            {/* Metrics Quick Strip */}
            <div className="flex items-center gap-6 pt-2 text-xs text-slate-300 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#A97B2E]" />
                <span className="font-semibold text-white">{totalSteps} {t('steps')}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#A97B2E]" />
                <span className="font-semibold text-white">{formatDuration(totalDays)}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <IndianRupee className="w-4 h-4" />
                <span className="font-bold">{formatRupees(totalCost)} ({t('fee')})</span>
              </div>
            </div>
          </div>

          {/* Right Action Stack */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {/* 1-Click Google Maps Turn-by-Turn Button */}
            {taskRoute?.googleMapsDirectionsUrl && (
              <a
                href={taskRoute.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#A97B2E]/20 transition-transform hover:scale-105"
              >
                <Navigation className="w-4 h-4" />
                <span>🗺️ Turn-by-Turn Route in Google Maps</span>
              </a>
            )}

            <button
              onClick={() => toggleChat(true)}
              className="px-5 py-3 rounded-2xl bg-[#1E2E4A] hover:bg-slate-800 border border-[#A97B2E]/50 text-[#E6C687] text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Bot className="w-4 h-4 text-[#D4AF37]" />
              <span>{t('askCivicBot')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Tracker */}
      <div className="p-5 rounded-2xl bg-[#1E2E4A] border border-slate-700/80 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-sm font-mono">
            {progressPercent}%
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm text-white">Your Progress Tracker</h4>
            <p className="text-xs text-slate-400">
              {completedCount} of {totalSteps} steps completed
            </p>
          </div>
        </div>

        <div className="w-full sm:flex-1 max-w-md bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Navigation View Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('graph')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'graph'
                ? 'bg-[#A97B2E] text-white shadow-md'
                : 'bg-[#1E2E4A] text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            📊 Dependency DAG Graph
          </button>
          <button
            onClick={() => setActiveTab('list')}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'list'
                ? 'bg-[#A97B2E] text-white shadow-md'
                : 'bg-[#1E2E4A] text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            📑 Step-by-Step List View
          </button>
        </div>

        <span className="hidden sm:inline-block text-xs font-mono text-slate-400">
          Click any step node in graph to highlight details
        </span>
      </div>

      {/* Main Tab View Content */}
      {activeTab === 'graph' ? (
        <div className="space-y-6">
          <DependencyGraph
            steps={currentTask.steps || []}
            completedSteps={completedSteps}
            onSelectStep={(stepId) => {
              setActiveTab('list');
              setTimeout(() => {
                const el = document.getElementById(`step-${stepId}`);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
          />

          <div className="p-4 rounded-xl bg-[#1E2E4A]/80 border border-slate-700 text-xs text-slate-300 flex items-center justify-between">
            <span>Prefer detailed list view with office timings & documents?</span>
            <button
              onClick={() => setActiveTab('list')}
              className="text-[#E6C687] hover:underline font-semibold"
            >
              Switch to List View →
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {currentTask.steps?.map((step, idx) => (
            <StepCard
              key={step.stepId}
              step={step}
              stepNumber={idx + 1}
              taskId={currentTask._id}
              allSteps={currentTask.steps || []}
              completedSteps={completedSteps}
              onMarkComplete={handleMarkComplete}
              onUploadProof={(stepId) => openProofUpload(stepId)}
              onReportOutdated={(stepId) => openFeedbackModal(stepId)}
            />
          ))}
        </div>
      )}

    </div>
  );
};
