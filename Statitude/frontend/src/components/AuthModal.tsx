import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, User as UserIcon, Building2, AlertCircle, Loader2 } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';
import { useAuthStore } from '../store/useAuthStore';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, authModalTab } = useTaskStore();
  const { login, register, isLoading, error, clearError } = useAuthStore();

  const [tab, setTab] = useState<'login' | 'register'>(authModalTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [municipality, setMunicipality] = useState('PMC');

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      if (tab === 'login') {
        await login({ email, password });
      } else {
        await register({ name, email, password, municipality });
      }
      closeAuthModal();
    } catch (err) {
      // Error handled in Zustand store
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#16233A] border border-[#A97B2E]/40 p-6 shadow-2xl text-white">
        
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Logo Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#A97B2E] to-[#5E4316] p-0.5 shadow-lg mb-2">
            <div className="w-full h-full bg-[#16233A] rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-[#E6C687]" />
            </div>
          </div>
          <h3 className="font-serif font-bold text-xl text-white">Statitude Account</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Track your progress & store verified proof documents
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl bg-[#1E2E4A] p-1 mb-6 border border-slate-700">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              clearError();
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
              tab === 'login'
                ? 'bg-[#A97B2E] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              clearError();
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
              tab === 'register'
                ? 'bg-[#A97B2E] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya Sharma"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1E2E4A] border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#A97B2E]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1E2E4A] border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#A97B2E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1E2E4A] border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#A97B2E]"
              />
            </div>
          </div>

          {tab === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Primary Municipality</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1E2E4A] border border-slate-700 text-white text-xs focus:outline-none focus:border-[#A97B2E]"
                >
                  <option value="PMC">PMC — Pune Municipal Corporation</option>
                  <option value="BMC">BMC — Brihanmumbai Municipal Corporation (Mumbai)</option>
                  <option value="PCMC">PCMC — Pimpri-Chinchwad Municipal Corp</option>
                  <option value="STATEWIDE">Statewide Maharashtra</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#A97B2E] to-[#8F6624] hover:from-[#B88A39] hover:to-[#9E722C] text-white font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Processing...
              </>
            ) : tab === 'login' ? (
              'Sign In to Statitude'
            ) : (
              'Create Account'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
