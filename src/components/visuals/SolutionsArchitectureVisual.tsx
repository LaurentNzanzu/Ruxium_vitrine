import * as React from 'react';

export function SolutionsArchitectureVisual({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full max-w-lg aspect-square flex items-center justify-center ${className}`}>
      <div className="absolute inset-4 bg-gradient-to-br from-brand-blue/10 via-transparent to-brand-navy/5 rounded-3xl" />

      <svg
        viewBox="0 0 560 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sol-layer-navy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#032B58" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#032B58" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id="sol-layer-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D88D0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#032B58" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Outer architectural frame */}
        <rect
          x="52"
          y="52"
          width="456"
          height="456"
          rx="36"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <rect
          x="76"
          y="76"
          width="408"
          height="408"
          rx="26"
          stroke="#787B7C"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.35"
        />

        {/* Vertical backbone connectors */}
        <line x1="280" y1="138" x2="280" y2="424" stroke="#0D88D0" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.55" />
        <line x1="168" y1="184" x2="168" y2="394" stroke="#787B7C" strokeWidth="1" opacity="0.3" />
        <line x1="392" y1="184" x2="392" y2="394" stroke="#787B7C" strokeWidth="1" opacity="0.3" />

        {/* Layer 1 (Top): Digital & Business Applications */}
        <rect x="108" y="114" width="344" height="72" rx="16" fill="#FFFFFF" stroke="#0D88D0" strokeWidth="1.6" />
        <rect x="128" y="134" width="32" height="32" rx="8" fill="#0D88D0" fillOpacity="0.12" />
        <circle cx="144" cy="150" r="6" fill="#0D88D0" />
        <rect x="176" y="138" width="144" height="9" rx="4.5" fill="#032B58" />
        <rect x="176" y="155" width="96" height="7" rx="3.5" fill="#787B7C" opacity="0.5" />
        <rect x="376" y="140" width="54" height="20" rx="10" fill="#0D88D0" fillOpacity="0.12" />

        {/* Layer 2: ERP / CRM & AI Automation */}
        <rect x="108" y="212" width="164" height="84" rx="16" fill="url(#sol-layer-blue)" stroke="#032B58" strokeWidth="1.3" opacity="0.95" />
        <circle cx="136" cy="240" r="8" fill="#032B58" />
        <rect x="154" y="235" width="88" height="9" rx="4.5" fill="#032B58" />
        <rect x="128" y="262" width="120" height="7" rx="3.5" fill="#787B7C" opacity="0.55" />
        <rect x="128" y="275" width="84" height="6" rx="3" fill="#787B7C" opacity="0.35" />

        <rect x="288" y="212" width="164" height="84" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <circle cx="316" cy="240" r="8" fill="#0D88D0" />
        <rect x="334" y="235" width="92" height="9" rx="4.5" fill="#032B58" />
        <rect x="308" y="262" width="118" height="7" rx="3.5" fill="#787B7C" opacity="0.55" />
        <rect x="308" y="275" width="76" height="6" rx="3" fill="#787B7C" opacity="0.35" />

        {/* Layer 3 (Base Foundation): Cloud, Network & Unified Security */}
        <rect x="108" y="324" width="344" height="96" rx="18" fill="url(#sol-layer-navy)" />
        <rect x="128" y="346" width="38" height="38" rx="10" fill="#FFFFFF" fillOpacity="0.12" />
        <circle cx="147" cy="365" r="7" fill="#0D88D0" />
        <rect x="182" y="350" width="176" height="10" rx="5" fill="#FFFFFF" />
        <rect x="182" y="370" width="232" height="7" rx="3.5" fill="#FFFFFF" opacity="0.45" />
        <rect x="182" y="386" width="150" height="6" rx="3" fill="#0D88D0" opacity="0.8" />

        {/* Central bridge nodes */}
        <circle cx="280" cy="186" r="5" fill="#0D88D0" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="280" cy="324" r="5" fill="#0D88D0" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="280" cy="420" r="5" fill="#032B58" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    </div>
  );
}
