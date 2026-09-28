import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Compass, MapPin } from 'lucide-react';
import taskService from '../services/taskService';
import TaskRouteMap from '../components/map/TaskRouteMap';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function TaskMapPage() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.getTaskById(id).then((data) => {
      setTask(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <LoadingSpinner message="Loading GPS office route..." />;
  if (!task) return <div className="container" style={{ padding: '4rem' }}>Task not found</div>;

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <Link to={`/tasks/${task._id}`} style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '1.5rem' }}>
        <ArrowLeft size={14} /> Back to {task.title}
      </Link>

      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Official Itinerary Map
        </span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>{task.title}</h1>
        <p style={{ color: 'var(--text-muted)' }}>{task.city} · {task.municipality}</p>
      </div>

      <TaskRouteMap task={task} />
    </div>
  );
}
