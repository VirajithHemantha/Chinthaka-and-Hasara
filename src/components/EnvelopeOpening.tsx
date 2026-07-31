import React, { useState, useRef } from "react";

interface EnvelopeOpeningProps {
  key?: React.Key;
  onComplete: () => void;
  onMusicStart?: () => void;
  event?: string | null;
  readyToTransition?: boolean;
}

export function EnvelopeOpening({
  onComplete,
  onMusicStart,
  readyToTransition = true,
}: EnvelopeOpeningProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  const handleReveal = () => {
    if (!readyToTransition || completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    if (onMusicStart) onMusicStart();
    window.setTimeout(() => onComplete(), 1000); // Wait for fade out
  };

  return (
    <div className={`fixed inset-0 z-[100] transition-opacity duration-1000 bg-black ${exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-95"
      >
        <source src="/openning.mp4" type="video/mp4" />
      </video>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/40">
        
        <div className="flex-1 flex flex-col items-center justify-center -mt-24 md:mt-20">
          <p className="text-black uppercase tracking-[0.4em] text-sm md:text-base font-serif mb-6 drop-shadow-lg">
            Wedding Invitation
          </p>
          
          <h1 className="font-names text-5xl md:text-8xl text-black drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)] font-normal leading-tight">
            Chinthaka
            <span className="block font-serif italic font-light text-3xl md:text-6xl text-black my-4 drop-shadow-md">&amp;</span>
            Hasara
          </h1>
        </div>

        <button 
          onClick={handleReveal}
          className="mb-24 px-10 py-4 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md rounded-full text-white uppercase tracking-[0.2em] text-sm transition-all duration-500 hover:scale-105 active:scale-95 group shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)] flex items-center gap-4"
        >
          <span>Tap to Reveal</span>
          <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
