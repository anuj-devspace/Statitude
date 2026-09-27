import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';
import { api } from '../lib/api';

export const ProofUploadModal: React.FC = () => {
  const { isProofUploadOpen, closeProofUpload, currentTask, activeStepForAction, fetchUserProgress } = useTaskStore();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isProofUploadOpen || !currentTask || !activeStepForAction) return null;

  const step = currentTask.steps.find((s) => s.stepId === activeStepForAction);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setFile(selected);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a document file');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      await api.uploadProof(currentTask._id, activeStepForAction, file);
      setSuccess(true);
      await fetchUserProgress(currentTask._id);
      setTimeout(() => {
        setSuccess(false);
        setFile(null);
        closeProofUpload();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to upload proof document');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#16233A] border border-[#A97B2E]/40 p-6 shadow-2xl text-white">
        
        {/* Close Button */}
        <button
          onClick={closeProofUpload}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#A97B2E]/20 border border-[#A97B2E]/40 flex items-center justify-center text-[#E6C687]">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg">Upload Proof Document</h3>
            <p className="text-xs text-slate-400">Step: {step?.title || activeStepForAction}</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h4 className="font-semibold text-emerald-300">Document Uploaded Successfully!</h4>
            <p className="text-xs text-slate-400">Your step progress has been updated with official proof.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <div className="border-2 border-dashed border-slate-700 hover:border-[#A97B2E] rounded-2xl p-6 text-center transition-colors cursor-pointer bg-[#1E2E4A]/50">
              <input
                type="file"
                onChange={handleFileChange}
                accept="image/jpeg,image/png,application/pdf"
                className="hidden"
                id="proof-upload-input"
              />
              <label htmlFor="proof-upload-input" className="cursor-pointer block">
                <FileText className="w-10 h-10 text-[#A97B2E] mx-auto mb-2" />
                <span className="text-sm font-medium text-slate-200 block">
                  {file ? file.name : 'Click to choose JPEG, PNG or PDF'}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Max size: 5MB • Receipt, acknowledgment slip, or stamped form
                </span>
              </label>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={closeProofUpload}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!file || isUploading}
                className="flex-1 py-2.5 rounded-xl bg-[#A97B2E] hover:bg-[#8F6624] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                  </>
                ) : (
                  'Submit Proof'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
