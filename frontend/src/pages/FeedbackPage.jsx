import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Star, 
  MessageSquare, 
  AlertTriangle, 
  CheckCircle2, 
  Send, 
  Loader2,
  Clock
} from 'lucide-react';
import taskService from '../services/taskService';
import feedbackService from '../services/feedbackService';
import Toast from '../components/common/Toast';
import { formatDate } from '../utils/formatters';

export default function FeedbackPage() {
  const [searchParams] = useSearchParams();
  const initialTaskId = searchParams.get('taskId') || '';
  const initialStepId = searchParams.get('stepId') || '';

  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(initialTaskId);
  const [selectedStep, setSelectedStep] = useState(initialStepId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [flaggedOutdated, setFlaggedOutdated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [recentFeedback, setRecentFeedback] = useState([]);

  useEffect(() => {
    taskService.searchTasks('', 'ALL').then((data) => {
      setTasks(data);
      if (!selectedTask && data.length > 0) {
        setSelectedTask(data[0]._id);
      }
    });
    feedbackService.listFeedback().then((res) => {
      setRecentFeedback(res.data || []);
    });
  }, []);

  const currentTaskObj = tasks.find((t) => t._id === selectedTask);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTask) return;

    setSubmitting(true);
    try {
      await feedbackService.submitFeedback({
        taskId: selectedTask,
        stepId: selectedStep || null,
        rating: Number(rating),
        comment: comment.trim(),
        flaggedOutdated: Boolean(flaggedOutdated),
      });

      setToastMsg('Thank you! Your feedback has been submitted for municipal review.');
      setComment('');
      setFlaggedOutdated(false);

      // Refresh feedback list
      const res = await feedbackService.listFeedback();
      setRecentFeedback(res.data || []);
    } catch (err) {
      setToastMsg(`Submission failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem', maxWidth: '780px' }}>
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Citizen Community Moderation
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          Report &amp; Verify Procedure Info
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Help fellow citizens by sharing office queue times, updated fees, or flagging outdated municipal guidelines.
        </p>
      </div>

      <div className="card" style={{ padding: '1.35rem', marginBottom: '2rem', boxShadow: 'var(--shadow-md)' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Task Select */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              Select Civic Procedure *
            </label>
            <select
              value={selectedTask}
              onChange={(e) => {
                setSelectedTask(e.target.value);
                setSelectedStep('');
              }}
              className="municipality-select"
              style={{ width: '100%', background: '#FFFFFF', padding: '0.45rem 0.65rem', fontSize: '0.825rem' }}
              required
            >
              {tasks.map((t) => (
                <option key={t._id} value={t._id}>
                  [{t.municipality}] {t.title} ({t.city})
                </option>
              ))}
            </select>
          </div>

          {/* Optional Step Select */}
          {currentTaskObj && currentTaskObj.steps && (
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                Specific Procedure Step (Optional)
              </label>
              <select
                value={selectedStep}
                onChange={(e) => setSelectedStep(e.target.value)}
                className="municipality-select"
                style={{ width: '100%', background: '#FFFFFF', padding: '0.45rem 0.65rem', fontSize: '0.825rem' }}
              >
                <option value="">General feedback for entire procedure</option>
                {currentTaskObj.steps.map((s, idx) => (
                  <option key={s.stepId} value={s.stepId}>
                    Step {idx + 1}: {s.title} ({s.officeType})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Star Rating */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              Accuracy &amp; Experience Rating:
            </label>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
                >
                  <Star
                    size={22}
                    color={star <= rating ? '#f59e0b' : '#cbd5e1'}
                    fill={star <= rating ? '#f59e0b' : 'transparent'}
                  />
                </button>
              ))}
              <span style={{ fontSize: '0.825rem', fontWeight: 700, marginLeft: '0.4rem', color: 'var(--text-main)' }}>
                {rating} / 5 Stars
              </span>
            </div>
          </div>

          {/* Comment */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              Your Observations &amp; Advice for Other Citizens
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={2000}
              rows={3}
              placeholder="e.g. Visited PMC Kasba Peth ward office today. Token queue closes early at 2 PM. Counter officer required 2 photocopies of parent Aadhaar..."
              style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', outline: 'none', fontSize: '0.85rem', fontFamily: 'inherit' }}
            />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', display: 'block', textAlign: 'right' }}>
              {comment.length} / 2000 characters
            </span>
          </div>

          {/* Flag Outdated Checkbox */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'var(--accent-amber-subtle)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
            <input
              type="checkbox"
              id="flagOutdatedCheck"
              checked={flaggedOutdated}
              onChange={(e) => setFlaggedOutdated(e.target.checked)}
              style={{ width: 18, height: 18, cursor: 'pointer' }}
            />
            <label htmlFor="flagOutdatedCheck" style={{ fontSize: '0.85rem', color: '#92400e', cursor: 'pointer', fontWeight: 600 }}>
              <AlertTriangle size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
              Flag this statutory information as potentially outdated or changed
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary btn-lg"
            style={{ marginTop: '0.5rem' }}
          >
            {submitting ? (
              <>
                <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Submitting...
              </>
            ) : (
              <>
                <Send size={18} /> Submit Citizen Feedback
              </>
            )}
          </button>
        </form>
      </div>

      {/* Community Feedback Feed */}
      <div>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Recent Citizen Submissions</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {recentFeedback.map((fb) => (
            <div key={fb._id} className="card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {[...Array(fb.rating)].map((_, i) => (
                    <Star key={i} size={14} color="#f59e0b" fill="#f59e0b" />
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                  {formatDate(fb.createdAt)}
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginBottom: '0.5rem' }}>
                "{fb.comment}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem' }}>
                <span className="badge" style={{ background: fb.status === 'reviewed' ? '#ecfdf5' : '#f1f5f9', color: fb.status === 'reviewed' ? '#065f46' : '#64748b' }}>
                  Status: {fb.status}
                </span>
                {fb.flaggedOutdated && (
                  <span className="badge" style={{ background: '#fff1f2', color: '#be123c' }}>
                    Flagged for verification
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
