import * as React from 'react';

export function TechNetworkVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full max-w-lg aspect-square flex items-center justify-center ${className}`}>
      {/* Background ambient circular gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,hsl(var(--brand-blue)/0.1)_0%,transparent_70%)] rounded-full filter blur-2xl" />

      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#032B58" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0D88D0" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#032B58" />
            <stop offset="100%" stopColor="#0D88D0" />
          </linearGradient>
          <linearGradient id="line-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D88D0" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0D88D0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#032B58" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Concentric orbital rings */}
        <circle cx="300" cy="300" r="240" stroke="#787B7C" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" />
        <circle cx="300" cy="300" r="180" stroke="#0D88D0" strokeWidth="1" opacity="0.25" />
        <circle cx="300" cy="300" r="120" stroke="#032B58" strokeWidth="1.5" opacity="0.2" />

        {/* Perspective grid baseplate */}
        <path d="M120 420 L300 500 L480 420 L300 340 Z" fill="url(#grid-grad)" stroke="#0D88D0" strokeWidth="1" opacity="0.6" />
        <path d="M180 420 L300 470 L420 420 L300 370 Z" stroke="#787B7C" strokeWidth="0.8" opacity="0.4" />

        {/* Network structural interconnected vectors */}
        <line x1="300" y1="120" x2="180" y2="240" stroke="url(#line-glow)" strokeWidth="1.5" />
        <line x1="300" y1="120" x2="420" y2="240" stroke="url(#line-glow)" strokeWidth="1.5" />
        <line x1="180" y1="240" x2="300" y2="300" stroke="url(#line-glow)" strokeWidth="1.5" />
        <line x1="420" y1="240" x2="300" y2="300" stroke="url(#line-glow)" strokeWidth="1.5" />
        <line x1="300" y1="300" x2="300" y2="420" stroke="url(#line-glow)" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="180" y1="240" x2="140" y2="340" stroke="#787B7C" strokeWidth="1" opacity="0.3" />
        <line x1="420" y1="240" x2="460" y2="340" stroke="#787B7C" strokeWidth="1" opacity="0.3" />

        {/* Central Core Element */}
        <circle cx="300" cy="300" r="28" fill="#FFFFFF" stroke="#032B58" strokeWidth="3" />
        <circle cx="300" cy="300" r="16" fill="url(#accent-grad)" />
        <circle cx="300" cy="300" r="6" fill="#FFFFFF" />

        {/* Satellite Node 1 (Top) */}
        <circle cx="300" cy="120" r="14" fill="#FFFFFF" stroke="#0D88D0" strokeWidth="2.5" />
        <circle cx="300" cy="120" r="6" fill="#0D88D0" />

        {/* Satellite Node 2 (Left) */}
        <circle cx="180" cy="240" r="16" fill="#FFFFFF" stroke="#032B58" strokeWidth="2.5" />
        <circle cx="180" cy="240" r="7" fill="#032B58" />

        {/* Satellite Node 3 (Right) */}
        <circle cx="420" cy="240" r="16" fill="#FFFFFF" stroke="#0D88D0" strokeWidth="2.5" />
        <circle cx="420" cy="240" r="7" fill="#0D88D0" />

        {/* Satellite Node 4 (Bottom Base) */}
        <circle cx="300" cy="420" r="12" fill="#FFFFFF" stroke="#787B7C" strokeWidth="2" />
        <circle cx="300" cy="420" r="5" fill="#787B7C" />

        {/* Small floating data pulses */}
        <circle cx="230" cy="170" r="3.5" fill="#0D88D0" opacity="0.8" />
        <circle cx="370" cy="170" r="3.5" fill="#032B58" opacity="0.8" />
        <circle cx="250" cy="280" r="3" fill="#0D88D0" opacity="0.9" />
        <circle cx="350" cy="280" r="3" fill="#032B58" opacity="0.9" />
      </svg>
    </div>
  );
}
