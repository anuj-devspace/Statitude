import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { TaskDetailPage } from './pages/TaskDetailPage';
import { DashboardPage } from './pages/DashboardPage';
import { CivicBotDrawer } from './components/CivicBotDrawer';
import { ProofUploadModal } from './components/ProofUploadModal';
import { OutdatedInfoModal } from './components/OutdatedInfoModal';
import { MultiTaskRouteModal } from './components/MultiTaskRouteModal';
import { AuthModal } from './components/AuthModal';
import { useTaskStore } from './store/useTaskStore';
import { useAuthStore } from './store/useAuthStore';
import { Bot } from 'lucide-react';

export function App() {
  const { toggleChat, isChatOpen } = useTaskStore();
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-[#16233A] text-slate-100 flex flex-col font-sans selection:bg-[#A97B2E] selection:text-white">
        
        {/* Main Sticky Navbar */}
        <Navbar />

        {/* Dynamic Page Views */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Routes>
            {/* Landing page for non-authenticated, task catalog for authenticated */}
            <Route path="/" element={isAuthenticated ? <HomePage /> : <LandingPage />} />
            <Route path="/tasks" element={<HomePage />} />
            <Route path="/task/:id" element={<TaskDetailPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>

        {/* Global Floating AI Assistant Trigger Button */}
        {!isChatOpen && (
          <button
            onClick={() => toggleChat(true)}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#A97B2E] text-white shadow-[0_10px_25px_rgba(169,123,46,0.5)] hover:scale-110 transition-transform duration-300 border-2 border-white/20 flex items-center gap-2 group"
            title="Ask CivicBot AI Assistant"
          >
            <Bot className="w-6 h-6 animate-pulse" />
            <span className="hidden group-hover:inline text-xs font-semibold pr-1 font-mono">
              CivicBot AI
            </span>
          </button>
        )}

        {/* Drawers & Modals */}
        <CivicBotDrawer />
        <ProofUploadModal />
        <OutdatedInfoModal />
        <MultiTaskRouteModal />
        <AuthModal />

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
