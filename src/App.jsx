import React, { useState, useEffect } from 'react';
import AnnouncementBanner from './components/AnnouncementBanner';
import Header from './components/Header';
import HeroSearch from './components/HeroSearch';
import RoadmapView from './components/RoadmapView';
import ArchitectureSection from './components/ArchitectureSection';
import PopularCatalog from './components/PopularCatalog';
import TrustSection from './components/TrustSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import Toast from './components/Toast';

import StepDetailsModal from './components/modals/StepDetailsModal';
import ClarificationModal from './components/modals/ClarificationModal';
import AdminModal from './components/modals/AdminModal';
import ApiConfigModal from './components/modals/ApiConfigModal';
import MyTasksModal from './components/modals/MyTasksModal';
import GenericInfoModal from './components/modals/GenericInfoModal';

import { TaskParser } from './services/taskParser';
import { AIExtractorService } from './services/aiExtractorService';
import { DatabaseProgressService } from './services/progressService';
import { AdminVerificationService } from './services/adminService';
import { ConfigService } from './services/configService';
import { ProcedureRepository } from './services/procedureRepository';

export default function App() {
  // Application State
  const [activeProcedure, setActiveProcedure] = useState(null);
  const [procedureProgress, setProcedureProgress] = useState({ completedSteps: [] });
  const [totalCompletedCount, setTotalCompletedCount] = useState(0);
  const [aiMode, setAiMode] = useState('reference_verified');
  const [auditStatus, setAuditStatus] = useState('Verified Official Source');
  const [lastSearchedTask, setLastSearchedTask] = useState(null);

  // Modals State
  const [selectedStepForDetails, setSelectedStepForDetails] = useState(null);
  const [pendingClarification, setPendingClarification] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [apiConfigModalOpen, setApiConfigModalOpen] = useState(false);
  const [myTasksModalOpen, setMyTasksModalOpen] = useState(false);
  const [genericModalData, setGenericModalData] = useState(null);

  // Toast State
  const [toast, setToast] = useState({ show: false, title: '', message: '' });

  const showToast = (title, message, duration = 4000) => {
    setToast({ show: true, title, message });
    setTimeout(() => {
      setToast({ show: false, title: '', message: '' });
    }, duration);
  };

  // Initial Load: Load config & completed count (Clean Home page, no default roadmap)
  useEffect(() => {
    const cfg = ConfigService.getConfig();
    setAiMode(cfg.mode || 'reference_verified');
    setTotalCompletedCount(DatabaseProgressService.getTotalCompletedCount());
  }, []);

  // Sync progress when activeProcedure changes
  useEffect(() => {
    if (activeProcedure) {
      const prog = DatabaseProgressService.getProgress(activeProcedure.id);
      setProcedureProgress(prog);
      const audit = AdminVerificationService.getAuditLog(activeProcedure.id);
      setAuditStatus(audit.status);
      setTotalCompletedCount(DatabaseProgressService.getTotalCompletedCount());
    }
  }, [activeProcedure]);

  // Execute Search Pipeline
  const executePipeline = async (parsed) => {
    setLastSearchedTask(parsed);
    showToast(
      'Discovering Government Sources',
      `Searching official .gov.in portals for "${parsed.task}" in ${parsed.location}...`
    );

    try {
      const proc = await AIExtractorService.extractProcedure(parsed);
      setActiveProcedure(proc);
      const prog = DatabaseProgressService.getProgress(proc.id);
      setProcedureProgress(prog);
      const audit = AdminVerificationService.getAuditLog(proc.id);
      setAuditStatus(audit.status);

      // Smooth scroll to preview section
      setTimeout(() => {
        const section = document.getElementById('roadmap-preview');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);
    } catch (err) {
      console.error('Extraction error:', err);
      showToast('Notice', 'Unable to verify complete procedure. Displaying nearest official charter.');
    }
  };

  // Handle Search Form Submission
  const handleSearch = (query, location) => {
    const parsed = TaskParser.parseUserQuery(query, location);
    if (parsed.needsClarification) {
      setPendingClarification(parsed);
    } else {
      executePipeline(parsed);
    }
  };

  // Handle Step Toggle Checkbox
  const handleToggleStep = (stepId) => {
    if (!activeProcedure) return;
    const updated = DatabaseProgressService.toggleStepComplete(activeProcedure, stepId);
    setProcedureProgress({ ...updated });
    setTotalCompletedCount(DatabaseProgressService.getTotalCompletedCount());

    const isNowComplete = (updated.completedSteps || []).includes(stepId);
    showToast(
      isNowComplete ? 'Step Marked Completed' : 'Step Reopened',
      `Updated progress for "${activeProcedure.task}".`
    );
  };

  // Handle Step Details Click
  const handleOpenStepDetails = (step) => {
    setSelectedStepForDetails(step);
  };

  // Handle Reset All Progress
  const handleResetProgress = () => {
    DatabaseProgressService.resetAllProgress();
    if (activeProcedure) {
      setProcedureProgress({ completedSteps: [] });
    }
    setTotalCompletedCount(0);
    showToast('Progress Reset', 'All checklist milestones have been reset.');
    setMyTasksModalOpen(false);
  };

  return (
    <div className="civicpath-app">
      {/* 1. Announcement Banner */}
      <AnnouncementBanner />

      {/* 2. Navigation Header */}
      <Header
        completedCount={totalCompletedCount}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenApiConfig={() => setApiConfigModalOpen(true)}
        onOpenMyTasks={() => setMyTasksModalOpen(true)}
      />

      <main>
        {/* 3. Hero Section with Search Bar */}
        <HeroSearch
          aiMode={aiMode}
          onSearch={handleSearch}
        />

        {/* 4. Dynamic Bureaucracy Roadmap Preview */}
        <RoadmapView
          procedure={activeProcedure}
          progress={procedureProgress}
          auditStatus={auditStatus}
          onToggleStep={handleToggleStep}
          onOpenStepDetails={handleOpenStepDetails}
          onExportChecklist={() => {
            showToast('Checklist Assembled', `Official requirements and forms for "${activeProcedure?.task}" prepared for export.`);
          }}
          onRetry={() => {
            if (lastSearchedTask) {
              executePipeline(lastSearchedTask);
            }
          }}
        />

        {/* 5. AI System Architecture Flow */}
        <ArchitectureSection />

        {/* 6. Popular Municipal Procedures Catalog */}
        <PopularCatalog
          onSelectTask={(query) => handleSearch(query, 'Mumbai, Maharashtra')}
        />

        {/* 7. Authoritative Verified Sources Policy */}
        <TrustSection />

        {/* 8. Call to Action */}
        <CtaSection />
      </main>

      {/* 9. Footer */}
      <Footer
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenApiConfig={() => setApiConfigModalOpen(true)}
        onOpenPrivacy={() => {
          setGenericModalData({
            title: 'CivicPath Privacy Policy',
            content: (
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  CivicPath is designed with a strict privacy-first architecture. We do not collect, track, or sell your personal municipal search queries or sensitive government identities.
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  All progress tracking and API keys remain stored locally inside your browser's LocalStorage.
                </p>
              </div>
            )
          });
        }}
        onOpenTerms={() => {
          setGenericModalData({
            title: 'Official Government Source Disclaimer',
            content: (
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  CivicPath is an independent civic-tech visualizer engineered to index and parse published public citizen charters, municipal acts, and state gazettes.
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  Statutory rules and fee schedules are subject to municipal updates. Always verify final submissions directly on the linked official government portal.
                </p>
              </div>
            )
          });
        }}
      />

      {/* 10. Global Toast Notification */}
      <Toast toast={toast} onClose={() => setToast({ show: false, title: '', message: '' })} />

      {/* MODALS */}
      {/* A. Step Details Slide-Over */}
      {selectedStepForDetails && activeProcedure && (
        <StepDetailsModal
          isOpen={!!selectedStepForDetails}
          step={selectedStepForDetails}
          procedure={activeProcedure}
          isCompleted={(procedureProgress.completedSteps || []).includes(selectedStepForDetails.id)}
          isUnlocked={
            activeProcedure.steps.findIndex(s => s.id === selectedStepForDetails.id) === 0 ||
            (procedureProgress.completedSteps || []).includes(
              activeProcedure.steps[activeProcedure.steps.findIndex(s => s.id === selectedStepForDetails.id) - 1]?.id
            )
          }
          onClose={() => setSelectedStepForDetails(null)}
          onToggleComplete={handleToggleStep}
        />
      )}

      {/* B. Targeted Clarification Modal */}
      {pendingClarification && (
        <ClarificationModal
          isOpen={!!pendingClarification}
          parsedTask={pendingClarification}
          onClose={() => setPendingClarification(null)}
          onSelectOption={(resolvedTask) => {
            setPendingClarification(null);
            executePipeline(resolvedTask);
          }}
          onSubmitLocation={(loc) => {
            const resolvedTask = {
              ...pendingClarification,
              location: loc,
              isMissingLocation: false,
              needsClarification: false
            };
            setPendingClarification(null);
            executePipeline(resolvedTask);
          }}
        />
      )}

      {/* C. Admin Source Verification Modal */}
      {adminModalOpen && (
        <AdminModal
          isOpen={adminModalOpen}
          procedure={activeProcedure || ProcedureRepository.DATA['business_gumasta_intimation']}
          onClose={() => setAdminModalOpen(false)}
          onStatusChange={(newStatus) => {
            setAuditStatus(newStatus);
            showToast('Admin Status Updated', `Procedure marked as "${newStatus}".`);
          }}
          onProcedureUpdate={(updatedProc) => {
            setActiveProcedure(updatedProc);
            showToast('Procedure Updated', `Administrative edits applied to "${updatedProc.task}".`);
          }}
        />
      )}

      {/* D. Gemini AI Config Modal */}
      {apiConfigModalOpen && (
        <ApiConfigModal
          isOpen={apiConfigModalOpen}
          onClose={() => setApiConfigModalOpen(false)}
          onSave={(cfg) => {
            setAiMode(cfg.mode);
            showToast(
              'Settings Saved',
              `Active Engine: ${cfg.mode === 'gemini_live' ? 'Live Gemini AI' : 'Verified Official Engine'}`
            );
          }}
        />
      )}

      {/* E. My Tasks Modal */}
      {myTasksModalOpen && (
        <MyTasksModal
          isOpen={myTasksModalOpen}
          onClose={() => setMyTasksModalOpen(false)}
          onSelectProcedure={(proc) => {
            setActiveProcedure(proc);
            const prog = DatabaseProgressService.getProgress(proc.id);
            setProcedureProgress(prog);
            setMyTasksModalOpen(false);
          }}
          onResetProgress={handleResetProgress}
        />
      )}

      {/* F. Generic Info Modal */}
      {genericModalData && (
        <GenericInfoModal
          isOpen={!!genericModalData}
          title={genericModalData.title}
          content={genericModalData.content}
          onClose={() => setGenericModalData(null)}
        />
      )}
    </div>
  );
}
