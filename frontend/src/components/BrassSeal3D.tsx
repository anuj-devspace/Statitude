import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface BrassSeal3DProps {
  onStamp?: () => void;
}

export const BrassSeal3D: React.FC<BrassSeal3DProps> = ({ onStamp }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isStamped, setIsStamped] = useState(false);
  const [stampCount, setStampCount] = useState(140289);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleStamp = () => {
    setIsStamped(true);
    setStampCount((prev) => prev + 1);
    if (onStamp) onStamp();
    setTimeout(() => {
      setIsStamped(false);
    }, 2500);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      className="relative flex flex-col items-center justify-center p-8 select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#1E2E4A]/80 to-[#16233A] border border-[#A97B2E]/30 shadow-2xl backdrop-blur-md transition-all duration-500"
    >
      {/* Background ambient gold glow */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none transition-all duration-700 blur-3xl"
        style={{
          background: `radial-gradient(circle at ${50 + mousePos.x * 40}% ${
            50 + mousePos.y * 40
          }%, #A97B2E 0%, transparent 70%)`,
        }}
      />

      {/* Grid line pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 pointer-events-none" />

      {/* Subtitle Badge */}
      <div className="z-10 flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[#A97B2E]/15 border border-[#A97B2E]/40 text-[#D4AF37] text-xs font-medium tracking-wider uppercase shadow-inner">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#E6C687]" />
        <span>The Official Inward Stamp Thesis</span>
      </div>

      {/* 3D Interactive Seal Container */}
      <div className="relative w-64 h-64 my-2 flex items-center justify-center cursor-pointer group" onClick={handleStamp}>
        
        {/* Embossed Paper Impression Base (Underneath the Seal) */}
        <div
          className={`absolute w-52 h-52 rounded-full border-4 transition-all duration-700 flex items-center justify-center ${
            isStamped
              ? 'scale-100 opacity-100 border-[#A97B2E] bg-gradient-to-br from-[#241A0E] via-[#3B2912] to-[#1A1208] shadow-[0_0_40px_rgba(169,123,46,0.8),inset_0_0_20px_rgba(0,0,0,0.8)]'
              : 'scale-90 opacity-40 border-dashed border-[#A97B2E]/40 bg-[#16233A]/50'
          }`}
        >
          {/* Stamped Ink Texture & Latent Text */}
          <div className="text-center p-4">
            <div className="text-[10px] font-mono tracking-widest text-[#E6C687] uppercase mb-1">
              {isStamped ? 'VERIFIED INWARD STAMP' : 'PRESS TO STAMP'}
            </div>
            <div className="font-serif font-bold text-xs tracking-wider text-[#A97B2E]">
              STATITUDE • 2026
            </div>
            {isStamped && (
              <div className="mt-2 flex items-center justify-center gap-1 text-[#22C55E] text-[11px] font-bold animate-bounce">
                <CheckCircle2 className="w-3.5 h-3.5" /> OFFICIAL IMPRINT
              </div>
            )}
          </div>
        </div>

        {/* Floating 3D Brass Seal Object */}
        <div
          className={`relative w-48 h-48 rounded-full transition-transform duration-300 transform-gpu shadow-2xl flex items-center justify-center ${
            isStamped
              ? 'scale-90 translate-y-4 shadow-[0_5px_15px_rgba(0,0,0,0.9)]'
              : 'hover:scale-105 shadow-[0_20px_50px_rgba(169,123,46,0.3)]'
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${
              isStamped ? 0 : -mousePos.y * 30
            }deg) rotateY(${isStamped ? 0 : mousePos.x * 30}deg) ${
              isStamped ? 'translateZ(-20px)' : 'translateZ(30px)'
            }`,
            background: 'radial-gradient(circle at 35% 35%, #F4E2BB 0%, #D4AF37 25%, #A97B2E 60%, #5E4316 100%)',
            boxShadow:
              'inset 0 2px 4px rgba(255,255,255,0.8), inset 0 -4px 8px rgba(0,0,0,0.8), 0 15px 35px rgba(0,0,0,0.6)',
          }}
        >
          {/* Brass Rim Ridges */}
          <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#5E4316]/60 pointer-events-none" />
          <div className="absolute inset-3 rounded-full border border-[#F4E2BB]/40 pointer-events-none" />

          {/* Inner Brass Core */}
          <div className="w-36 h-36 rounded-full bg-gradient-to-br from-[#A97B2E] via-[#5E4316] to-[#2E2009] p-3 flex flex-col items-center justify-center text-center shadow-inner border border-[#D4AF37]/50">
            <ShieldCheck className="w-10 h-10 text-[#F4E2BB] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-1" />
            <div className="font-serif font-black text-xs tracking-widest text-[#F4E2BB] uppercase drop-shadow">
              STATITUDE
            </div>
            <div className="text-[9px] font-mono tracking-tighter text-[#E6C687]">
              CIVIC BUREAUCRACY
            </div>
            <div className="text-[8px] font-sans font-semibold text-[#D4AF37] mt-1 bg-[#16233A]/80 px-2 py-0.5 rounded-full border border-[#A97B2E]/40">
              CLICK TO STAMP
            </div>
          </div>
        </div>
      </div>

      {/* Thesis Quote */}
      <div className="z-10 mt-6 text-center max-w-sm">
        <p className="italic font-serif text-sm text-[#E6C687] leading-relaxed">
          "Digital India is the distance from the inward stamp."
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Statitude transforms administrative anxiety into complete clarity, structured step-by-step guidance, and predictable outcome.
        </p>
      </div>

      {/* Counter Footer */}
      <div className="z-10 mt-4 pt-4 border-t border-slate-700/50 w-full flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#A97B2E]" /> Official Audit Seal
        </span>
        <span className="font-mono text-[#E6C687] font-semibold">
          {stampCount.toLocaleString('en-IN')} Imprints Issued
        </span>
      </div>
    </div>
  );
};
