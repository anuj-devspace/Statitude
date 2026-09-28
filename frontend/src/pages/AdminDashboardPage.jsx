import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Star, 
  Filter, 
  Check, 
  Loader2 
} from 'lucide-react';
import feedbackService from '../services/feedbackService';
import taskService from '../services/taskService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Toast from '../components/common/Toast';
import { formatDate } from '../utils/formatters';

export default function AdminDashboardPage() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    async function loadAdminData() {
      try {
        const [fbData, taskData] = await Promise.all([
          feedbackService.listFeedback(),
          taskService.searchTasks('', 'ALL'),
        ]);
        setFeedbackList(fbData.data || []);
        setTasks(taskData);
      } catch (err) {
        console.error('Admin load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, []);

  const handleMarkReviewed = async (id) => {
    try {
      await feedbackService.updateFeedbackStatus(id, 'reviewed');
      setFeedbackList((prev) =>
        prev.map((f) => (f._id === id ? { ...f, status: 'reviewed' } : f))
      );
      setToastMsg('Feedback marked as reviewed.');
    } catch (err) {
      setToastMsg(`Status update failed: ${err.message}`);
    }
  };

  const filtered = statusFilter === 'ALL'
    ? feedbackList
    : feedbackList.filter((f) => f.status === statusFilter);

  if (loading) return <LoadingSpinner message="Loading Admin Audit Dashboard..." />;

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem' }}>
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
        <span className="badge badge-verified" style={{ marginBottom: '0.35rem' }}>
          <ShieldCheck size={13} /> Official Auditor Portal
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          Statitude Governance &amp; Moderation
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Review citizen feedback submissions, approve procedure updates, and manage municipal data veracity.
        </p>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid-3" style={{ marginBottom: '1.75rem' }}>
        <div className="card" style={{ padding: '1rem', borderLeft: '3px solid var(--primary-600)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>TOTAL SUBMISSIONS</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.15rem' }}>
            {feedbackList.length}
          </div>
        </div>

        <div className="card" style={{ padding: '1rem', borderLeft: '3px solid #f59e0b' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>PENDING REVIEWS</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#b45309', marginTop: '0.15rem' }}>
            {feedbackList.filter((f) => f.status === 'pending').length}
          </div>
        </div>

        <div className="card" style={{ padding: '1rem', borderLeft: '3px solid #10b981' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>ACTIVE STATUTORY TASKS</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#059669', marginTop: '0.15rem' }}>
            {tasks.length}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Filter Status:</span>
        <button
          type="button"
          onClick={() => setStatusFilter('ALL')}
          className={`btn btn-sm ${statusFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All ({feedbackList.length})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('pending')}
          className={`btn btn-sm ${statusFilter === 'pending' ? 'btn-emerald' : 'btn-secondary'}`}
        >
          Pending ({feedbackList.filter((f) => f.status === 'pending').length})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('reviewed')}
          className={`btn btn-sm ${statusFilter === 'reviewed' ? 'btn-outline' : 'btn-secondary'}`}
        >
          Reviewed ({feedbackList.filter((f) => f.status === 'reviewed').length})
        </button>
      </div>

      {/* Feedback Review Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {filtered.map((fb) => {
          const taskObj = tasks.find((t) => t._id === fb.taskId);

          return (
            <div key={fb._id} className="card" style={{ padding: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
                    <span className="badge" style={{ background: fb.status === 'reviewed' ? '#ecfdf5' : '#fef3c7', color: fb.status === 'reviewed' ? '#065f46' : '#92400e' }}>
                      {fb.status.toUpperCase()}
                    </span>
                    {fb.flaggedOutdated && (
                      <span className="badge" style={{ background: '#fff1f2', color: '#be123c' }}>
                        <AlertTriangle size={11} /> Flagged Outdated
                      </span>
                    )}
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>
                      {formatDate(fb.createdAt)}
                    </span>
                  </div>

                  <strong style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                    Task: {taskObj?.title || fb.taskId}
                  </strong>
                  {fb.stepId && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                      Step: {fb.stepId}
                    </span>
                  )}
                </div>

                {fb.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => handleMarkReviewed(fb._id)}
                    className="btn btn-emerald btn-sm"
                  >
                    <Check size={13} /> Mark as Reviewed
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', gap: '2px', marginBottom: '0.4rem' }}>
                {[...Array(fb.rating || 5)].map((_, i) => (
                  <Star key={i} size={12} color="#f59e0b" fill="#f59e0b" />
                ))}
              </div>

              <p style={{ fontSize: '0.825rem', color: 'var(--text-body)', background: 'var(--bg-subtle)', padding: '0.6rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                "{fb.comment || 'No textual comment provided.'}"
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
