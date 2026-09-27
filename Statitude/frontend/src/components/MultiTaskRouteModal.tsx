import React, { useState, useEffect } from 'react';
import { X, Route as RouteIcon, MapPin, ExternalLink, Navigation, Building2, CheckCircle2 } from 'lucide-react';
import { useTaskStore } from '../store/useTaskStore';
import { api } from '../lib/api';
import type { MultiTaskRoute } from '../types';

export const MultiTaskRouteModal: React.FC = () => {
  const { isRouteModalOpen, closeRouteModal, selectedMunicipality } = useTaskStore();
  const [municipality, setMunicipality] = useState(selectedMunicipality === 'ALL' ? 'BMC' : selectedMunicipality);
  const [routeData, setRouteData] = useState<MultiTaskRoute | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isRouteModalOpen) {
      loadRoute(municipality);
    }
  }, [isRouteModalOpen, municipality]);

  const loadRoute = async (muni: string) => {
    setIsLoading(true);
    try {
      const data = await api.getMultiTaskRoute(muni);
      setRouteData(data);
    } catch (err) {
      console.error('Failed to load multi-task route', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isRouteModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-[#16233A] border border-[#A97B2E]/40 p-6 shadow-2xl text-white flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#A97B2E] p-0.5 shadow-md">
              <div className="w-full h-full bg-[#16233A] rounded-[10px] flex items-center justify-center">
                <RouteIcon className="w-5 h-5 text-[#E6C687]" />
              </div>
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg">Multi-Task Route Builder</h3>
              <p className="text-xs text-slate-400">
                Optimal turn-by-turn itinerary connecting municipal offices across tasks
              </p>
            </div>
          </div>

          <button
            onClick={closeRouteModal}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="py-4 flex items-center justify-between gap-4 border-b border-slate-800/80">
          <span className="text-xs font-medium text-slate-300">Select Municipality:</span>
          <div className="flex items-center gap-2">
            {['BMC', 'PMC', 'PCMC'].map((code) => (
              <button
                key={code}
                onClick={() => setMunicipality(code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  municipality === code
                    ? 'bg-[#A97B2E] text-white shadow-md'
                    : 'bg-[#1E2E4A] text-slate-400 hover:text-white border border-slate-700'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {isLoading ? (
            <div className="py-12 text-center text-xs text-slate-400">
              Generating optimal Google Maps multi-stop itinerary...
            </div>
          ) : routeData ? (
            <>
              {/* Google Maps Launch Card */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#1E2E4A] to-[#253759] border border-[#A97B2E]/40 flex flex-wrap items-center justify-between gap-3 shadow-lg">
                <div>
                  <div className="text-xs font-mono text-[#E6C687] uppercase tracking-wider mb-1">
                    {routeData.municipality} City Route • {routeData.totalStops} Stops
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Combined Itinerary for {routeData.tasksCount} Municipal Services
                  </div>
                </div>

                <a
                  href={routeData.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#A97B2E] hover:bg-[#8F6624] text-white text-xs font-semibold flex items-center gap-2 transition-transform hover:scale-105 shadow-md"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open Full Route in Google Maps</span>
                </a>
              </div>

              {/* Tasks Included */}
              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Connected Tasks</h4>
                <div className="space-y-2">
                  {routeData.tasks?.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl bg-[#1E2E4A] border border-slate-800 text-xs flex items-center justify-between"
                    >
                      <span className="text-slate-200 font-medium">{t.title}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stops Itinerary */}
              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Sequential Stop Sequence</h4>
                <div className="space-y-3">
                  {routeData.stops?.map((stop) => (
                    <div
                      key={stop.stepNumber}
                      className="p-3.5 rounded-xl bg-[#1E2E4A]/80 border border-slate-700/80 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#A97B2E] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {stop.stepNumber}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="font-semibold text-xs text-white">{stop.officeType}</h5>
                          <span className="text-[10px] font-mono text-slate-400">
                            Stop #{stop.stepNumber}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {stop.address || 'Municipal Office'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              No multi-task route found for this municipality.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={closeRouteModal}
            className="px-5 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
