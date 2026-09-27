import React from 'react';
import { ListChecks, ClipboardList, CheckCircle2 } from 'lucide-react';
import { DatabaseProgressService } from '../../services/progressService';
import { ProcedureRepository } from '../../services/procedureRepository';

export default function MyTasksModal({
  isOpen,
  onClose,
  onSelectProcedure,
  onResetProgress
}) {
  if (!isOpen) return null;

  const allProgress = DatabaseProgressService.getAllActiveTasks();
  const keys = Object.keys(allProgress);

  return (
    <div className="modal-overlay open" id="myTasksModal" aria-hidden="false">
      <div className="modal-dialog">
        
        <div className="modal-header">
          <div className="modal-title-wrap">
            <ListChecks size={20} className="modal-title-icon" />
            <h3>My Active Applications &amp; Progress</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body" id="myTasksModalBody">
          {keys.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)' }}>
              <ClipboardList size={36} style={{ marginBottom: '0.5rem', color: 'var(--primary-400)' }} />
              <p>No active tasks yet. Check off steps in any roadmap to track your progress!</p>
            </div>
          ) : (
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                You have active checklist progress in <strong>{keys.length} procedure{keys.length > 1 ? 's' : ''}</strong>:
              </p>
              <div className="my-tasks-list">
                {keys.map((k) => {
                  const p = allProgress[k];
                  const proc = p?.procedure || ProcedureRepository.getProcedure(k);
                  const total = proc?.steps ? proc.steps.length : 0;
                  const done = (p.completedSteps || []).length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const taskTitle = proc?.task || p?.taskName || 'Civic Procedure';
                  const taskLocation = proc?.location || p?.location || 'Municipal Area';

                  return (
                    <div
                      key={k}
                      className="my-task-item"
                      style={{ cursor: 'pointer', padding: '0.85rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '0.75rem', transition: 'all 0.2s ease' }}
                      onClick={() => {
                        if (proc && onSelectProcedure) {
                          onSelectProcedure(proc);
                          onClose();
                        }
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                        <strong style={{ fontSize: '0.9rem', color: 'var(--primary-900)' }}>{taskTitle}</strong>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: done === total && total > 0 ? 'var(--accent-600)' : 'var(--primary-600)' }}>
                          {done}/{total} Steps ({pct}%)
                        </span>
                      </div>
                      <div className="progress-track" style={{ height: '6px', margin: '6px 0' }}>
                        <div className="progress-fill" style={{ width: `${pct}%` }}></div>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Jurisdiction: {taskLocation}</span>
                        <span>{done === total && total > 0 ? '🎉 Completed' : 'In Progress'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-outline"
            id="resetProgressBtn"
            onClick={onResetProgress}
          >
            Reset All Progress
          </button>
          <button className="btn btn-primary" onClick={onClose}>Close</button>
        </div>

      </div>
    </div>
  );
}
