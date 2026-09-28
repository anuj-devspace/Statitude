import React, { useState, useEffect, useMemo } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  IndianRupee, 
  CheckCircle2, 
  ExternalLink,
  GitFork,
  Navigation
} from 'lucide-react';
import taskService from '../services/taskService';
import TaskRouteMap from '../components/map/TaskRouteMap';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency, formatDuration } from '../utils/formatters';

export default function RoutePlannerPage() {
  const [tasks, setTasks] = useState([]);
  const [selectedTaskIds, setSelectedTaskIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.searchTasks('', 'ALL').then((data) => {
      setTasks(data);
      if (data.length >= 2) {
        setSelectedTaskIds([data[0]._id, data[1]._id]);
      } else if (data.length > 0) {
        setSelectedTaskIds([data[0]._id]);
      }
      setLoading(false);
    });
  }, []);

  const toggleTask = (id) => {
    setSelectedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Combine selected tasks into a virtual combined task
  const combinedTask = useMemo(() => {
    const selected = tasks.filter((t) => selectedTaskIds.includes(t._id));
    if (selected.length === 0) return null;

    const allSteps = [];
    let totalCost = 0;
    let totalDurationMins = 0;

    selected.forEach((task) => {
      totalCost += task.totalCost || 0;
      totalDurationMins += task.totalDurationMins || 0;
      task.steps.forEach((s) => {
        allSteps.push({
          ...s,
          taskTitle: task.title,
        });
      });
    });

    return {
      _id: 'combined-route',
      title: `Combined Itinerary (${selected.length} Civic Tasks)`,
      municipality: selected[0]?.municipality || 'MULTIPLE',
      city: selected[0]?.city || 'Maharashtra',
      totalCost,
      totalDurationMins,
      steps: allSteps,
    };
  }, [tasks, selectedTaskIds]);

  if (loading) return <LoadingSpinner message="Assembling multi-task itinerary..." />;

  return (
    <div className="container" style={{ padding: '1.75rem 1.25rem' }}>
      <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Smart Office Itinerary
        </span>
        <h1 style={{ fontSize: '1.65rem', marginTop: '0.2rem', marginBottom: '0.35rem' }}>
          Multi-Task Route Planner
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Combine multiple municipal applications into a single streamlined itinerary to visit all relevant ward offices in one efficient trip.
        </p>
      </div>

      {/* Task Selector Checklist */}
      <div className="card" style={{ padding: '1.15rem', marginBottom: '1.75rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Select Tasks to Combine:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.65rem' }}>
          {tasks.map((t) => {
            const isChecked = selectedTaskIds.includes(t._id);
            return (
              <div
                key={t._id}
                onClick={() => toggleTask(t._id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.65rem 0.75rem',
                  border: isChecked ? '2px solid var(--primary-600)' : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  background: isChecked ? 'var(--primary-50)' : '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}}
                  style={{ width: 16, height: 16, cursor: 'pointer' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary-700)' }}>
                    {t.municipality} · {t.city}
                  </div>
                  <strong style={{ fontSize: '0.825rem', color: 'var(--text-main)', display: 'block', lineHeight: 1.25 }}>
                    {t.title}
                  </strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {t.steps.length} steps · {formatCurrency(t.totalCost)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Combined Map & Overview */}
      {combinedTask ? (
        <div>
          {/* Metrics summary */}
          <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
            <div className="card" style={{ padding: '0.95rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 700 }}>COMBINED STOPS</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.15rem' }}>
                {combinedTask.steps.length} Offices
              </div>
            </div>
            <div className="card" style={{ padding: '0.95rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 700 }}>COMBINED FEES</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#059669', marginTop: '0.15rem' }}>
                {formatCurrency(combinedTask.totalCost)}
              </div>
            </div>
            <div className="card" style={{ padding: '0.95rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 700 }}>ESTIMATED DURATION</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#3b82f6', marginTop: '0.15rem' }}>
                {formatDuration(combinedTask.totalDurationMins)}
              </div>
            </div>
          </div>

          <TaskRouteMap task={combinedTask} />
        </div>
      ) : (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Please select at least one task above to generate a route map.
        </div>
      )}
    </div>
  );
}
