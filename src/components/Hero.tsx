import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Layers, Compass, Landmark } from 'lucide-react';

interface HeroProps {
  onLearnMore: () => void;
  onExploreGuides: () => void;
}

export default function Hero({ onLearnMore, onExploreGuides }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4.5rem)] flex items-center bg-[#F8F7F5] overflow-hidden px-6 py-12 lg:py-20">
      {/* Editorial Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left: Text & Pitch */}
        <div className="lg:col-span-7 flex flex-col items-start text-left max-w-2xl">
          {/* Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-[11px] uppercase tracking-widest text-[#7C3AED] font-bold"
          >
            Educational Infrastructure // CHAPTER 00
          </motion.div>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tighter text-[#111111] leading-[1] lg:leading-[0.88] mb-8"
          >
            DeFi Made<br />Simple.
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg sm:text-xl text-[#666666] max-w-[480px] leading-relaxed mb-10 font-normal"
          >
            Learn how Concrete Protocol automates yield generation, improves capital efficiency, and makes decentralized finance accessible for everyone.
          </motion.p>

          {/* Interactive Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            id="hero-actions-container"
          >
            <button
              onClick={onLearnMore}
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-[#111111] text-white rounded-sm text-sm font-semibold hover:bg-black transition-colors cursor-pointer"
            >
              Start Learning
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={onExploreGuides}
              className="flex items-center justify-center gap-2 px-8 py-4 border border-[#E5E5E5] rounded-sm text-sm font-semibold hover:bg-[#F3F1EE] transition-colors cursor-pointer bg-white"
            >
              <BookOpen className="w-4 h-4 text-[#666666]" />
              Explore Guides
            </button>
          </motion.div>

          {/* Secondary stats or highlights - clean & minimal */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-[#E5E5E5] pt-8 mt-12 w-full max-w-lg"
          >
            <div>
              <div className="font-mono text-2xl font-bold tracking-tight text-[#111111]">100%</div>
              <div className="font-sans text-xs text-[#666666] tracking-tight">Automated Rebalancing</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tracking-tight text-[#111111]">ctAssets</div>
              <div className="font-sans text-xs text-[#666666] tracking-tight">Accruing Value Receipt</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tracking-tight text-[#111111]">0 Custody</div>
              <div className="font-sans text-xs text-[#666666] tracking-tight">Key-Risk Interception</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Premium Moai Museum Showcase Render (Hand-crafted SVG and CSS) */}
        <div className="lg:col-span-5 h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center relative w-full">
          {/* Subtle glowing pedestal background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-radial from-[#7C3AED]/8 via-transparent to-transparent filter blur-2xl animate-pulse"></div>

          {/* Core Sculptural Pedestal & Framing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[380px] h-full flex flex-col items-center justify-center group"
          >
            {/* The Glass Cabinet/Spotlight outline */}
            <div className="absolute inset-0 rounded-sm border border-[#E5E5E5] bg-[#F3F1EE] flex flex-col justify-between p-6 overflow-hidden shadow-sm">
              
              {/* Museum card labels inside cabinet */}
              <div className="flex justify-between items-center w-full">
                <span className="font-mono text-[10px] text-[#666666] tracking-widest uppercase">CONCRETE ARCHIVE</span>
                <span className="font-mono text-[10px] text-[#7C3AED] tracking-wider font-semibold">STAGE-01</span>
              </div>

              {/* Museum spotlight beams (SVG overlay) */}
              <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#7C3AED]/12 to-transparent opacity-60 pointer-events-none transform -skew-x-12 translate-x-8 filter blur-lg"></div>
              
              <div className="relative w-full h-[320px] flex items-center justify-center py-4">
                {/* The Moai Sculpture SVG */}
                <motion.svg 
                  viewBox="0 0 200 300" 
                  className="w-full max-w-[180px] h-full drop-shadow-[0_20px_40px_rgba(17,17,17,0.12)] cursor-pointer"
                  whileHover={{ scale: 1.03, rotateY: 3 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                >
                  <defs>
                    {/* Shadow / Highlight Gradients */}
                    <linearGradient id="stone-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" /> {/* High gloss from top-left */}
                      <stop offset="35%" stopColor="#D4CFC9" />
                      <stop offset="70%" stopColor="#A8A29A" />
                      <stop offset="100%" stopColor="#5C5751" /> {/* Deep shadow at bottom */}
                    </linearGradient>

                    <linearGradient id="moai-highlights" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8"/>
                      <stop offset="30%" stopColor="#F3EFEC" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.2"/>
                    </linearGradient>

                    <radialGradient id="eyeball-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity="0"/>
                    </radialGradient>

                    {/* Filter for stone noise */}
                    <filter id="stone-texture" x="0%" y="0%" width="100%" height="100%">
                      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
                      <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="2" result="light">
                        <feDistantLight azimuth="45" elevation="60" />
                      </feDiffuseLighting>
                      <feBlend mode="multiply" in="SourceGraphic" in2="light" />
                    </filter>
                  </defs>

                  {/* Statuette Shadow Projection */}
                  <ellipse cx="100" cy="285" rx="50" ry="12" fill="#111111" fillOpacity="0.22" filter="blur(5px)" />

                  {/* Moai Monolithic Chest, shoulders & base outline */}
                  <path 
                    d="M 50 280 C 50 250, 45 190, 55 160 L 145 160 C 155 190, 150 250, 150 280 Z" 
                    fill="url(#stone-gradient)" 
                  />
                  {/* Chest details/cracks (minimalistic line art) */}
                  <path d="M 100 160 L 100 240" stroke="#7E7871" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 3"/>
                  <path d="M 68 210 L 132 210" stroke="#7E7871" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 72 235 L 128 235" stroke="#7E7871" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Moai Head / Long Jaw Outline */}
                  <path 
                    d="M 60 160 L 60 40 C 60 30, 80 20, 100 20 C 120 20, 140 30, 140 40 L 140 160 C 140 170, 130 180, 100 180 C 70 180, 60 170, 60 160 Z" 
                    fill="url(#stone-gradient)" 
                  />

                  {/* Iconic Heavy Brow line */}
                  <path 
                    d="M 65 65 L 135 65 C 135 65, 100 70, 65 65 Z" 
                    fill="#4A4540" 
                  />
                  <rect x="68" y="58" width="64" height="6" rx="2" fill="#5E5852" />

                  {/* Strong elongated nose structure */}
                  <path 
                    d="M 94 65 L 91 125 L 109 125 L 106 65 Z" 
                    fill="#EADED5" 
                    opacity="0.85"
                  />
                  {/* Nostrils base */}
                  <path d="M 88 123 C 88 123, 100 133, 112 123 Z" fill="#3D3833"/>

                  {/* Eyes under deep shadows */}
                  <ellipse cx="80" cy="78" rx="8" ry="4" fill="#3A342F" opacity="0.9" />
                  <ellipse cx="120" cy="78" rx="8" ry="4" fill="#3A342F" opacity="0.9" />

                  {/* Mystical purple glow hidden inside deep socket orbits */}
                  <circle cx="80" cy="78" r="5" fill="url(#eyeball-glow)" />
                  <circle cx="120" cy="78" r="5" fill="url(#eyeball-glow)" />

                  {/* Severe angular high-cut jaw/cheekbone */}
                  <path d="M 60 120 L 75 160 L 100 170 L 125 160 L 140 120" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3" />

                  {/* Elongated Ear Lobes */}
                  <path d="M 60 55 C 50 55, 48 110, 60 130 Z" fill="url(#stone-gradient)" />
                  <path d="M 140 55 C 150 55, 152 110, 140 130 Z" fill="url(#stone-gradient)" />

                  {/* Tight pursed thin lips */}
                  <line x1="88" y1="145" x2="112" y2="145" stroke="#3D3833" strokeWidth="3" strokeLinecap="round" />
                  <line x1="91" y1="145" x2="109" y2="145" stroke="#E5E5E5" strokeWidth="1" strokeLinecap="round" />

                  {/* Highlights and shading overlays */}
                  <path d="M 62 42 L 62 158" stroke="url(#moai-highlights)" strokeWidth="3" opacity="0.4" />
                </motion.svg>
              </div>

              {/* Museum details under the shelf */}
              <div className="flex flex-col items-center text-center w-full mt-2">
                <span className="font-sans text-xs font-bold text-[#111111]">CONCRETE MOAI HERO RENDER</span>
                <span className="font-mono text-[9px] text-[#666666] mt-1 tracking-wider">CUSTODY PROOF SECURED // INVARIANT ZERO-ERROR</span>
              </div>

            </div>

            {/* Glowing spotlight source at the bottom (aesthetic stand indicator) */}
            <div className="w-16 h-1 bg-[#7C3AED]/45 rounded-full absolute bottom-4 blur-xs transform scale-x-150"></div>
          </motion.div>
        </div>

      </div>

      {/* Mystical Moai Neon Sunset Backdrop (Lightly Blended) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden opacity-[0.16] transition-opacity duration-700">
        <svg 
          className="absolute inset-0 w-full h-full" 
          preserveAspectRatio="none" 
          viewBox="0 0 1440 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* The dramatic neon sunset sky gradient */}
            <linearGradient id="neonSunset" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2e1065" stopOpacity="0.85"/>
              <stop offset="40%" stopColor="#701a75" stopOpacity="0.8"/>
              <stop offset="70%" stopColor="#ec4899" stopOpacity="0.7"/>
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.5"/>
            </linearGradient>

            {/* Glowing neon clouds simulation */}
            <radialGradient id="skyGlow1" cx="65%" cy="35%" r="45%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.45"/>
              <stop offset="100%" stopColor="#701a75" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="skyGlow2" cx="30%" cy="50%" r="40%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0"/>
            </radialGradient>

            {/* Statue shadow gradient */}
            <linearGradient id="statueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.95"/>
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95"/>
            </linearGradient>

            {/* Neon highlights on statue profiles */}
            <linearGradient id="neonRimHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.85"/>
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.65"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
            </linearGradient>

            {/* Hills gradients */}
            <linearGradient id="hillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.95"/>
            </linearGradient>
            <linearGradient id="hillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#115e59" stopOpacity="0.75"/>
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95"/>
            </linearGradient>
          </defs>

          {/* Sky background */}
          <rect width="1440" height="900" fill="url(#neonSunset)" />
          <circle cx="936" cy="315" r="648" fill="url(#skyGlow1)" />
          <circle cx="432" cy="450" r="576" fill="url(#skyGlow2)" />

          {/* Back Hill Slope */}
          <path d="M 0 540 Q 360 480 720 590 T 1440 630 L 1440 900 L 0 900 Z" fill="url(#hillGrad1)" />

          {/* Moai silhouettes along the back hill (smaller, deeper back) */}
          {/* Back Moai 1 */}
          <g transform="translate(680, 440) scale(0.35)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="#2e1065" 
              opacity="0.85"
            />
          </g>
          {/* Back Moai 2 */}
          <g transform="translate(850, 480) scale(0.28)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="#2e1065" 
              opacity="0.8"
            />
          </g>

          {/* Front Hill Slope (matching user green slope going from top-left to bottom-right) */}
          <path d="M 0 360 C 400 540, 900 600, 1440 700 L 1440 900 L 0 900 Z" fill="url(#hillGrad2)" opacity="0.9" />

          {/* Primary Detail Moai Statues (matching composition) */}
          {/* Big Moai on the left (closer, detailed) */}
          <g transform="translate(20, 220) scale(1.35)">
            {/* Main Silhouette body */}
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="url(#statueGrad)" 
            />
            {/* Neon rim violet glow along the left edge/profile */}
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178" 
              stroke="url(#neonRimHighlight)" 
              strokeWidth="3.5" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.9"
            />
          </g>

          {/* Second Moai (middle distance, mid-right) */}
          <g transform="translate(480, 395) scale(0.9)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="url(#statueGrad)" 
            />
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178" 
              stroke="url(#neonRimHighlight)" 
              strokeWidth="2.5" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>

          {/* Third Moai (mid-right) */}
          <g transform="translate(720, 465) scale(0.68)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="url(#statueGrad)" 
            />
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178" 
              stroke="url(#neonRimHighlight)" 
              strokeWidth="2" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>

          {/* Fourth Moai (further right) */}
          <g transform="translate(940, 520) scale(0.5)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="url(#statueGrad)" 
            />
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178" 
              stroke="url(#neonRimHighlight)" 
              strokeWidth="1.5" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>

          {/* Fifth Moai (farthest right) */}
          <g transform="translate(1120, 560) scale(0.38)">
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178 C 95 185, 110 185, 120 185 C 125 150, 130 100, 120 40 Z" 
              fill="url(#statueGrad)" 
            />
            <path 
              d="M 110 40 L 75 40 C 70 40, 68 45, 68 53 L 74 65 L 55 105 L 72 110 L 72 125 L 65 130 L 75 135 L 70 152 L 60 162 L 82 178" 
              stroke="url(#neonRimHighlight)" 
              strokeWidth="1" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
        </svg>
      </div>

      {/* Background design accents (grids/lines that mimic blueprints) */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#292524_1px,transparent_1px),linear-gradient(to_bottom,#292524_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>
    </section>
  );
}
