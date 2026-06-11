import React from 'react';

interface ConcreteWatermarkProps {
  className?: string;
  size?: number | string;
}

export default function ConcreteWatermark({ className = '', size = '100%' }: ConcreteWatermarkProps) {
  return (
    <div className={`pointer-events-none select-none transition-all duration-300 ${className}`}>
      <svg 
        viewBox="0 0 200 440" 
        width={size} 
        height={size} 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-neutral-400 dark:text-neutral-600"
      >
        {/* Subtle Drop Shadow under chin / body */}
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="headGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* 1. Shoulders & Torso Body */}
        <path 
          d="M 30,280 C 30,260 170,260 170,280 L 170,430 L 30,430 Z" 
          fill="url(#bodyGrad)"
        />

        {/* Inside details of Torso */}
        {/* Chest center dashed vertical line */}
        <line 
          x1="100" 
          y1="280" 
          x2="100" 
          y2="385" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeDasharray="4,4" 
          strokeOpacity="0.5"
        />

        {/* Upper horizontal chest slash line */}
        <line 
          x1="45" 
          y1="325" 
          x2="155" 
          y2="325" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeOpacity="0.5"
        />

        {/* Lower horizontal chest slash line */}
        <line 
          x1="45" 
          y1="365" 
          x2="155" 
          y2="365" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeOpacity="0.5"
        />

        {/* 2. Neck connection */}
        <path 
          d="M 75,210 L 75,280 L 125,280 L 125,210 Z" 
          fill="currentColor" 
          fillOpacity="0.12" 
        />

        {/* 3. Left & Right Ears */}
        {/* Left Ear */}
        <path 
          d="M 46,95 C 32,95 32,205 46,205 Z" 
          fill="currentColor" 
          fillOpacity="0.08" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeOpacity="0.15"
        />
        {/* Right Ear */}
        <path 
          d="M 154,95 C 168,95 168,205 154,205 Z" 
          fill="currentColor" 
          fillOpacity="0.08" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeOpacity="0.15"
        />

        {/* 4. Head Structure */}
        {/* Rounded top crown, long narrow structured jawline to a tapered pointed-flat chin */}
        <path 
          d="M 46,55 
             C 46,12 154,12 154,55 
             L 154,215 
             C 154,242 100,265 100,265 
             C 100,265 46,242 46,215 
             Z" 
          fill="url(#headGrad)" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeOpacity="0.25"
        />

        {/* Sharp chin angle line details */}
        <path 
          d="M 46,215 Q 100,240 100,265" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeOpacity="0.2"
        />
        <path 
          d="M 154,215 Q 100,240 100,265" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeOpacity="0.2"
        />

        {/* 5. Forehead brow straight line (The prominent horizontal block) */}
        <rect 
          x="40" 
          y="71" 
          width="120" 
          height="14" 
          rx="1" 
          fill="currentColor" 
          fillOpacity="0.55" 
        />

        {/* 6. Glowing oval purple eyes */}
        {/* Left Eye */}
        <rect 
          x="54" 
          y="95" 
          width="28" 
          height="12" 
          rx="6" 
          fill="#5B21B6" 
          fillOpacity="0.75" 
          stroke="#7C3AED" 
          strokeWidth="1"
          strokeOpacity="0.9"
        />
        {/* Right Eye */}
        <rect 
          x="118" 
          y="95" 
          width="28" 
          height="12" 
          rx="6" 
          fill="#5B21B6" 
          fillOpacity="0.75" 
          stroke="#7C3AED" 
          strokeWidth="1"
          strokeOpacity="0.9"
        />

        {/* 7. Pronounced white cement long trapezoidal nose */}
        <path 
          d="M 91,85 L 109,85 L 120,186 L 80,186 Z" 
          fill="#FFFFFF" 
          fillOpacity="0.9" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeOpacity="0.15"
        />

        {/* 8. Concrete single horizontal slit mouth */}
        <rect 
          x="82" 
          y="204" 
          width="36" 
          height="6" 
          rx="1.5" 
          fill="currentColor" 
          fillOpacity="0.45" 
        />
      </svg>
    </div>
  );
}
