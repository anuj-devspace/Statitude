import React from 'react';
import {
  MapPin,
  Clock,
  FileCheck,
  CheckCircle2,
  Upload,
  Flag,
  ExternalLink,
  ShieldCheck,
  Lock,
  IndianRupee,
  Building2,
  AlertTriangle,
} from 'lucide-react';
import type { TaskStep, CompletedStep } from '../types';
import { formatRupees } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';
import { useTaskStore } from '../store/useTaskStore';

interface StepCardProps {
  step: TaskStep;
  stepNumber: number;
  taskId: string;
  allSteps: TaskStep[];
  completedSteps?: CompletedStep[];
  onMarkComplete: (stepId: string) => void;
  onUploadProof: (stepId: string) => void;
  onReportOutdated: (stepId: string) => void;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  stepNumber,
  taskId,
  allSteps,
  completedSteps = [],
  onMarkComplete,
  onUploadProof,
  onReportOutdated,
}) => {
  const { isAuthenticated } = useAuthStore();
  const { openAuthModal } = useTaskStore();

  const isCompleted = completedSteps.some((s) => s.stepId === step.stepId);
  const completedProof = completedSteps.find((s) => s.stepId === step.stepId)?.proofDocUrl;

  // Check if prerequisites are completed
  const prereqs = step.dependsOnStepIds || step.dependsOn || [];
  const unfulfilledPrereqs = prereqs
    .map((pId) => allSteps.find((s) => s.stepId === pId))
    .filter((pStep) => pStep && !completedSteps.some((cs) => cs.stepId === pStep.stepId));

  const isBlocked = unfulfilledPrereqs.length > 0;

  const handleCompleteClick = () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    onMarkComplete(step.stepId);
  };

  const handleUploadClick = () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    onUploadProof(step.stepId);
  };

  return (
    <div
      id={`step-${step.stepId}`}
      className={`rounded-2xl border transition-all duration-300 ${
        isCompleted
          ? 'bg-[#16233A] border-emerald-500/60 shadow-[0_0_20px_rgba(34,197,94,0.1)]'
          : isBlocked
          ? 'bg-[#1E2E4A]/60 border-slate-700/80 opacity-80'
          : 'bg-[#1E2E4A] border-slate-700 hover:border-[#A97B2E]/60 shadow-lg'
      } p-6 mb-6`}
    >
      {/* Step Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-lg shadow-md ${
              isCompleted
                ? 'bg-emerald-500 text-white'
                : isBlocked
                ? 'bg-slate-700 text-slate-400'
                : 'bg-gradient-to-br from-[#D4AF37] to-[#A97B2E] text-white'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : stepNumber}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#E6C687]">
                {step.officeType}
              </span>
              {isCompleted && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  Completed
                </span>
              )}
              {isBlocked && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Locked by Prerequisite
                </span>
              )}
            </div>
            <h3 className="text-lg font-serif font-bold text-white mt-0.5">{step.title}</h3>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {!isCompleted ? (
            <button
              onClick={handleCompleteClick}
              disabled={isBlocked}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md ${
                isBlocked
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-900/30'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark Completed</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleUploadClick}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-[#E6C687] border border-[#A97B2E]/40 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{completedProof ? 'Update Proof' : 'Upload Receipt/Proof'}</span>
              </button>
            </div>
          )}

          <button
            onClick={() => onReportOutdated(step.stepId)}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-slate-700 transition-colors"
            title="Report Outdated Information"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Prerequisite Alert Banner */}
      {isBlocked && (
        <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Must complete prerequisite step first:{' '}
            <strong className="underline">
              {unfulfilledPrereqs.map((p) => p?.title).join(', ')}
            </strong>
          </span>
        </div>
      )}

      {/* Proof Badge if uploaded */}
      {completedProof && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>Proof Document Attached</span>
          </div>
          <a
            href={completedProof}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-mono"
          >
            View Document <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Office Location & Timings */}
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#16233A] border border-slate-800">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono uppercase text-[#A97B2E] flex items-center gap-1 font-semibold">
                <Building2 className="w-3.5 h-3.5" /> Office Location
              </span>
              {step.googleMapsUrl && (
                <a
                  href={step.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1 hover:underline"
                >
                  Open in Google Maps <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-xs text-slate-200 font-medium leading-relaxed">
              {step.officeLocation?.address || 'Municipal Ward Office'}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#16233A] border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#A97B2E]" /> Office Hours
            </span>
            <span className="text-slate-200 font-mono font-semibold">
              {step.officeTimings || '10:00 AM – 5:00 PM (Mon–Fri)'}
            </span>
          </div>
        </div>

        {/* Required Documents Checklist */}
        <div className="p-4 rounded-xl bg-[#16233A] border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono uppercase text-[#E6C687] font-semibold flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5 text-[#A97B2E]" /> Required Documents ({step.requiredDocuments?.length || 0})
            </span>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              Verified Checklist
            </span>
          </div>

          <ul className="space-y-2">
            {step.requiredDocuments?.map((doc, idx) => (
              <li key={idx} className="flex items-start justify-between gap-2 text-xs">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A97B2E] shrink-0 mt-0.5" />
                  <span className="text-slate-200">{doc.name}</span>
                </div>
                {doc.official && (
                  <span className="shrink-0 px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    Official
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cost & Duration Footer Bar */}
      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <IndianRupee className="w-3.5 h-3.5" /> Fee: {formatRupees(step.estimatedCostInRupees || 0)}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-[#A97B2E]" /> Est. Time: {step.estimatedDays} Day(s)
          </span>
        </div>

        <span className="text-[11px] font-mono text-slate-500">
          ID: {step.stepId}
        </span>
      </div>
    </div>
  );
};
