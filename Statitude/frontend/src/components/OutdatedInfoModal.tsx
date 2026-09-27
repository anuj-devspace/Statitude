import React, { useState } from 'react';
import { X, Flag, Star, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../lib/api';

export const OutdatedInfoModal: React.FC = () => {
  const { isFeedbackModalOpen, closeFeedbackModal, currentTask, activeStepForAction, openAuthModal } = useTaskStore();
  const { isAuthenticated } = useAuthStore();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [flaggedOutdated, setFlaggedOutdated] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isFeedbackModalOpen || !currentTask) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      closeFeedbackModal();
      openAuthModal('login');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await api.submitFeedback({
        taskId: currentTask._id,
        stepId: activeStepForAction || undefined,
        rating,
        comment,
        flaggedOutdated,
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setComment('');
        closeFeedbackModal();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to submit feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#16233A] border border-[#A97B2E]/40 p-6 shadow-2xl text-white">
        
        <button
          onClick={closeFeedbackModal}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Flag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg">Report Outdated Information</h3>
            <p className="text-xs text-slate-400">Help keep Statitude 100% accurate for all citizens</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h4 className="font-semibold text-emerald-300">Feedback Submitted!</h4>
            <p className="text-xs text-slate-400">Thank you. Municipal audit team will review your report.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Rating Stars */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                How accurate was this step?
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'text-[#D4AF37] fill-[#D4AF37]'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Outdated Checkbox */}
            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#1E2E4A] border border-slate-700">
              <input
                type="checkbox"
                id="flaggedOutdated"
                checked={flaggedOutdated}
                onChange={(e) => setFlaggedOutdated(e.target.checked)}
                className="w-4 h-4 rounded text-[#A97B2E] bg-slate-800 border-slate-600 focus:ring-0"
              />
              <label htmlFor="flaggedOutdated" className="text-xs text-slate-200 cursor-pointer">
                Flag this information as outdated or modified by municipality
              </label>
            </div>

            {/* Comment Field */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Details / What changed? (e.g. new office location, altered fee)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe what changed or how your experience went..."
                rows={4}
                className="w-full p-3 rounded-xl bg-[#1E2E4A] border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#A97B2E]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={closeFeedbackModal}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-xl bg-[#A97B2E] hover:bg-[#8F6624] text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  'Submit Report'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
