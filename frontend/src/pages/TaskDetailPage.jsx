import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  Building2, 
  MapPin, 
  GitFork, 
  Clock, 
  IndianRupee, 
  ShieldCheck, 
  CheckCircle2, 
  Compass, 
  FileCheck2, 
  MessageSquare, 
  ArrowLeft,
  Upload,
  Share2
} from 'lucide-react';
import taskService from '../services/taskService';
import progressService from '../services/progressService';
import StepCard from '../components/tasks/StepCard';
import DependencyGraph from '../components/graph/DependencyGraph';
import TaskRouteMap from '../components/map/TaskRouteMap';
import ProgressBar from '../components/progress/ProgressBar';
import ProofUploadModal from '../components/progress/ProofUploadModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Toast from '../components/common/Toast';
import { MunicipalityBadge, VerifiedBadge } from '../components/common/Badge';
import { formatCurrency, formatDuration, formatDate } from '../utils/formatters';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [progress, setProgress] = useState({ completedSteps: [] });
  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'graph' | 'map' | 'checklist'
  const [loading, setLoading] = useState(true);
  
  // Modals & toast
  const [uploadStep, setUploadStep] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [selectedMapStep, setSelectedMapStep] = useState(null);

  useEffect(() => {
    async function loadTaskAndProgress() {
      setLoading(true);
      try {
        const taskData = await taskService.getTaskById(id);
        setTask(taskData);

        const progressData = await progressService.getProgress(taskData._id);
        setProgress(progressData);
      } catch (err) {
        console.error('Error loading task details', err);
      } finally {
        setLoading(false);
      }
    }
    loadTaskAndProgress();
  }, [id]);

  const handleToggleComplete = async (stepId) => {
    const targetStep = task?.steps?.find((s) => s.stepId === stepId);
    if (!targetStep) return;

    const currentCompletedList = progress.completedSteps || [];
    const isAlreadyCompleted = currentCompletedList.some((s) => s.stepId === stepId);

    // If attempting to complete a locked step, enforce dependency check
    if (!isAlreadyCompleted) {
      const currentCompletedIds = new Set(currentCompletedList.map((s) => s.stepId));
      const isUnlocked =
        !targetStep.dependsOn ||
        targetStep.dependsOn.length === 0 ||
        targetStep.dependsOn.every((depId) => currentCompletedIds.has(depId));

      if (!isUnlocked) {
        const msg = targetStep.dependsOn && targetStep.dependsOn.length > 1
          ? 'Complete the required previous steps first'
          : 'Complete the previous step first';
        setToastMsg(`⚠️ Cannot complete step: ${msg}`);
        return;
      }
    }

    try {
      let nextCompletedSteps;
      if (isAlreadyCompleted) {
        // Unmark this step, and recursively unmark any downstream steps that depend on it
        const validCompletedSet = new Set(currentCompletedList.map((s) => s.stepId));
        validCompletedSet.delete(stepId);

        let changed = true;
        while (changed) {
          changed = false;
          for (const s of task.steps) {
            if (validCompletedSet.has(s.stepId) && s.dependsOn && s.dependsOn.length > 0) {
              const allDepsMet = s.dependsOn.every((dId) => validCompletedSet.has(dId));
              if (!allDepsMet) {
                validCompletedSet.delete(s.stepId);
                changed = true;
              }
            }
          }
        }
        nextCompletedSteps = currentCompletedList.filter((s) => validCompletedSet.has(s.stepId));
      } else {
        nextCompletedSteps = [
          ...currentCompletedList,
          {
            stepId,
            completedAt: new Date().toISOString(),
            proofDocUrl: ''
          }
        ];
      }

      const updatedProgress = {
        taskId: task._id,
        completedSteps: nextCompletedSteps,
        startedAt: progress.startedAt || new Date().toISOString()
      };

      // Persist locally
      localStorage.setItem(`statitude_progress_${task._id}`, JSON.stringify(updatedProgress));
      setProgress(updatedProgress);

      const isCompleteNow = nextCompletedSteps.length === task.steps.length;
      if (isCompleteNow) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setToastMsg('🎉 Congratulations! You have completed all statutory steps for this task!');
      } else {
        setToastMsg(isAlreadyCompleted ? 'Step marked incomplete.' : 'Step marked complete.');
      }
    } catch (err) {
      setToastMsg(`Error updating step: ${err.message}`);
    }
  };

  const handleUploadSuccess = (stepId, proofDocUrl) => {
    setProgress((prev) => {
      const existing = [...(prev.completedSteps || [])];
      const idx = existing.findIndex((s) => s.stepId === stepId);
      if (idx >= 0) {
        existing[idx] = { ...existing[idx], proofDocUrl };
      } else {
        existing.push({ stepId, completedAt: new Date().toISOString(), proofDocUrl });
      }
      return { ...prev, completedSteps: existing };
    });
    setToastMsg('Document proof verified and attached to step.');
  };

  const handleViewOnMap = (step) => {
    setSelectedMapStep(step.stepId);
    setActiveTab('map');
  };

  if (loading) return <LoadingSpinner message="Assembling statutory step dependency graph..." />;
  if (!task) return <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>Task not found</div>;

  const completedStepIds = new Set((progress.completedSteps || []).map((s) => s.stepId));
  const completedCount = completedStepIds.size;

  return (
    <div>
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Top Banner Header */}
      <div className="task-header-banner" style={{ padding: '1.25rem 0 1.15rem', marginBottom: '1.25rem' }}>
        <div className="container task-header-inner" style={{ gap: '0.5rem' }}>
          <Link to="/tasks" style={{ color: '#94a3b8', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
            <ArrowLeft size={13} /> Back to Search
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <MunicipalityBadge code={task.municipality} />
            {task.verified && <VerifiedBadge text="Statutory Citizen Charter" />}
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              Category: <strong style={{ color: '#e2e8f0' }}>{task.category}</strong>
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.85rem)', color: 'white', lineHeight: 1.25 }}>
            {task.title}
          </h1>

          <p style={{ fontSize: '0.875rem', color: '#cbd5e1', maxWidth: '780px', lineHeight: 1.45 }}>
            {task.description || `Official procedural roadmap for ${task.title} in ${task.city}, Maharashtra.`}
          </p>

          {/* Quick Metrics Bar */}
          <div className="task-meta-row" style={{ marginTop: '0.35rem', gap: '0.5rem' }}>
            <div className="task-stat-chip">
              <GitFork size={13} color="#3b82f6" />
              <span><strong>{task.steps.length}</strong> Steps</span>
            </div>

            <div className="task-stat-chip">
              <IndianRupee size={13} color="#10b981" />
              <span>Official Fee: <strong>{formatCurrency(task.totalCost)}</strong></span>
            </div>

            <div className="task-stat-chip">
              <Clock size={13} color="#8b5cf6" />
              <span>Duration: <strong>{formatDuration(task.totalDurationMins)}</strong></span>
            </div>

            <div className="task-stat-chip">
              <MapPin size={13} color="#f59e0b" />
              <span>{task.city}, {task.state}</span>
            </div>

            {task.lastVerifiedAt && (
              <div className="task-stat-chip" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#a7f3d0' }}>
                <ShieldCheck size={13} />
                <span>Verified: {formatDate(task.lastVerifiedAt)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="container">
        {/* Progress bar */}
        <ProgressBar totalSteps={task.steps.length} completedCount={completedCount} />

        {/* Tab Navigation */}
        <div className="tabs-nav">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmap')}
          >
            <GitFork size={17} /> Step-by-Step Roadmap ({task.steps.length})
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'graph' ? 'active' : ''}`}
            onClick={() => setActiveTab('graph')}
          >
            <GitFork size={17} style={{ transform: 'rotate(90deg)' }} /> Interactive Dependency Graph
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <Compass size={17} /> Office Route &amp; GPS Map
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'checklist' ? 'active' : ''}`}
            onClick={() => setActiveTab('checklist')}
          >
            <FileCheck2 size={17} /> Document Checklist &amp; Proofs
          </button>
        </div>

        {/* TAB 1: Step-by-Step Roadmap */}
        {activeTab === 'roadmap' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {task.steps.map((step, idx) => {
              const isCompleted = completedStepIds.has(step.stepId);
              const isUnlocked =
                !step.dependsOn ||
                step.dependsOn.length === 0 ||
                step.dependsOn.every((pId) => completedStepIds.has(pId));
              
              const progressEntry = (progress.completedSteps || []).find((s) => s.stepId === step.stepId);

              return (
                <StepCard
                  key={step.stepId}
                  step={step}
                  stepNumber={idx + 1}
                  index={idx}
                  isCompleted={isCompleted}
                  isUnlocked={isUnlocked}
                  proofDocUrl={progressEntry?.proofDocUrl}
                  onToggleComplete={handleToggleComplete}
                  onOpenUpload={(s) => setUploadStep(s)}
                  onOpenFeedback={(s) => navigate(`/feedback?taskId=${task._id}&stepId=${s.stepId}`)}
                  onViewOnMap={handleViewOnMap}
                />
              );
            })}
          </div>
        )}

        {/* TAB 2: Interactive Dependency Graph */}
        {activeTab === 'graph' && (
          <div>
            <div style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Pan and zoom the dependency flowchart. Click any node to jump to that step's details.
            </div>
            <DependencyGraph
              task={task}
              completedSteps={progress.completedSteps || []}
              onSelectStep={(step) => {
                setActiveTab('roadmap');
                setTimeout(() => {
                  document.getElementById(`step-${step.stepId}`)?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            />
          </div>
        )}

        {/* TAB 3: GPS Route & Map */}
        {activeTab === 'map' && (
          <TaskRouteMap task={task} selectedStepId={selectedMapStep} />
        )}

        {/* TAB 4: Document Checklist & Proofs */}
        {activeTab === 'checklist' && (
          <div className="card" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              Master Required Documents Checklist
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1.15rem' }}>
              Carry the original and photocopies of each statutory document before visiting municipal counters.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {task.steps.map((step, sIdx) => (
                <div key={step.stepId} style={{ padding: '0.75rem 0.95rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-800)', marginBottom: '0.35rem' }}>
                    Step {sIdx + 1}: {step.title}
                  </div>
                  {step.requiredDocuments && step.requiredDocuments.length > 0 ? (
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {step.requiredDocuments.map((doc, dIdx) => (
                        <li key={dIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                          <CheckCircle2 size={13} color={doc.official ? '#059669' : '#3b82f6'} />
                          <span>{doc.name}</span>
                          {doc.official && (
                            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#065f46', background: '#a7f3d0', padding: '1px 5px', borderRadius: '3px' }}>
                              Statutory
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>No physical papers required for this online step.</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Proof Upload Modal */}
      <ProofUploadModal
        isOpen={!!uploadStep}
        onClose={() => setUploadStep(null)}
        taskId={task._id}
        step={uploadStep}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
}
