import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, GitFork, ArrowRight, Clock, Building2, Upload } from 'lucide-react';
import taskService from '../services/taskService';
import progressService from '../services/progressService';
import { formatDuration } from '../utils/formatters';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function ProgressPage() {
  const [tasks, setTasks] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAllProgress() {
      try {
        const allTasks = await taskService.searchTasks('', 'ALL');
        setTasks(allTasks);

        const map = {};
        for (const t of allTasks) {
          const prog = await progressService.getProgress(t._id);
          map[t._id] = prog;
        }
        setProgressMap(map);
      } catch (err) {
        console.error('Progress load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadAllProgress();
  }, []);

  if (loading) return <LoadingSpinner message="Loading your task progress records..." />;

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem' }}>
      <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Personal Dashboard
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          My Civic Task Progress
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Track ongoing municipal applications, verified receipts, and pending step requirements.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tasks.map((task) => {
          const prog = progressMap[task._id] || { completedSteps: [] };
          const completedCount = (prog.completedSteps || []).length;
          const totalSteps = task.steps.length;
          const percentage = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
          const isComplete = percentage === 100 && totalSteps > 0;

          return (
            <div key={task._id} className="card" style={{ padding: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                    <span className="badge badge-pmc">{task.municipality}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{task.city}</span>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>{task.title}</h3>
                </div>

                <Link to={`/tasks/${task._id}`} className="btn btn-primary btn-sm" style={{ padding: '0.25rem 0.65rem', fontSize: '0.75rem' }}>
                  {completedCount > 0 ? 'Resume Task' : 'Start Task'} <ArrowRight size={13} />
                </Link>
              </div>

              {/* Progress bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: 'var(--text-body)', fontWeight: 600 }}>
                    {completedCount} of {totalSteps} steps completed
                  </span>
                  <span style={{ fontWeight: 800, color: isComplete ? '#059669' : 'var(--primary-600)' }}>
                    {percentage}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '7px', background: 'var(--bg-muted)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: isComplete ? '#10B981' : 'var(--primary-600)',
                      borderRadius: 'var(--radius-full)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
