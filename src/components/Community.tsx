import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { Users, Award, ShieldAlert, Sparkles, TrendingUp, Calendar, Heart, Share2, HelpCircle } from 'lucide-react';
import { COMMUNITY_ROLES } from '../data/content';

export default function Community() {
  const [levelVal, setLevelVal] = useState<number>(5);

  // Derive active community role based on selected slider level
  const activeRole = useMemo(() => {
    // Find the nearest milestone role that levelVal is tracking
    const matched = COMMUNITY_ROLES.slice().reverse().find(r => levelVal >= r.level);
    return matched || COMMUNITY_ROLES[0];
  }, [levelVal]);

  return (
    <section id="community" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] border-t border-[#E5E5E5] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 06 // CONTRIBUTION TIER
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Roles & Community Progression
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Dual Interactive Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Core explanation cards */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            <div className="bg-white rounded-sm border border-[#E5E5E5] p-6 shadow-sm">
              <span className="font-mono text-[9px] text-[#7C3AED] font-black uppercase tracking-wider block mb-2">
                CORE SYSTEM PRINCIPLES
              </span>
              <h3 className="font-sans text-lg font-bold text-[#111111] mb-2">
                Consistency Over Volume
              </h3>
              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                The Concrete Protocol community rewards quality interactions over rapid automated outputs. Every valid message contributes 15-20 XP toward milestone role unlocks, while low-effort messages add zero progression factor.
              </p>
            </div>

            <div className="bg-white rounded-sm border border-[#E5E5E5] p-6 shadow-sm">
              <span className="font-mono text-[9px] text-[#7C3AED] font-black uppercase tracking-wider block mb-2">
                STREAK INCENTIVES
              </span>
              <h3 className="font-sans text-lg font-bold text-[#111111] mb-2">
                Daily Check-ins & Referrals
              </h3>
              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                By maintaining a consecutive 14-day check-in streak on the network, participants unlock 75 bonus Bags. Introducing friends through promotional codes unlocks additional tier boosts.
              </p>
            </div>

            {/* General community roles tip */}
            <div className="border-l-2 border-[#7C3AED] pl-4 py-1">
              <span className="font-sans text-xs font-bold leading-tight block text-[#111111] uppercase mb-1">
                Badge Claim Process
              </span>
              <p className="font-sans text-[11px] text-[#666666] leading-normal">
                Reaching milestone Level 5, 10, 17 or 25 does not auto-credit bags. After reaching an activity milestone on Connected Discord channels, visit our platform workspace to manually verify and claim your badge.
              </p>
            </div>

          </div>

          {/* Right Block: The Premium Guild Progression Slider (Interactive Workspace) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-10 shadow-sm flex flex-col justify-between">
            
            {/* Widget Title */}
            <div className="flex items-center gap-2 border-b border-[#E5E5E5]/60 pb-4 mb-6">
              <Award className="w-5 h-5 text-[#7C3AED]" />
              <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                Ecosystem Progression Simulator
              </span>
              <span className="font-mono text-[9px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm font-black ml-auto">
                INTERACTIVE PREVIEW
              </span>
            </div>

            {/* Level Slider Block */}
            <div className="space-y-6 mb-8 text-left">
              <div className="flex justify-between items-center bg-[#F8F7F5] p-4 rounded-sm border border-[#E5E5E5]">
                <div>
                  <span className="font-sans text-xs text-[#666666] uppercase tracking-wide block">
                    Your Simulated Level
                  </span>
                  <span className="font-mono text-2xl font-black text-[#111111]">
                    Level {levelVal}
                  </span>
                </div>
                {/* Milestone flag */}
                <div className="h-10 px-3.5 bg-white border border-[#E5E5E5] rounded-sm flex items-center justify-center font-mono text-xs font-bold text-[#7C3AED]">
                  {levelVal >= 30 ? '🎖️ Access T' : levelVal >= 25 ? 'Veteran 25' : levelVal >= 17 ? 'Milestone 17' : levelVal >= 10 ? 'Milestone 10' : 'Novice 5'}
                </div>
              </div>

              {/* Real Input Range Slider */}
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={levelVal}
                  onChange={(e) => setLevelVal(Number(e.target.value))}
                  className="w-full h-2 bg-[#F3F1EE] rounded-sm appearance-none cursor-pointer accent-[#7C3AED]"
                  id="progression-slider"
                />
                
                {/* Track Milestones ticks label */}
                <div className="flex justify-between text-[10px] font-mono text-[#666666] mt-2 px-1">
                  <span>Lvl 1</span>
                  <span>Lvl 5</span>
                  <span>Lvl 10</span>
                  <span>Lvl 17</span>
                  <span>Lvl 25</span>
                  <span>Lvl 30</span>
                </div>
              </div>
            </div>

            {/* Dynamic Role Reveal Container styled like a modern passport badge */}
            <div className="border border-[#E5E5E5] bg-[#F8F7F5]/50 rounded-sm p-5 sm:p-7 relative overflow-hidden text-left shadow-inner">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.roleName}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  
                  {/* Left sub-column: Dynamic Shield Graphic (Bespoke SVG) */}
                  <div className="md:col-span-4 flex flex-col items-center">
                    <svg viewBox="0 0 100 120" className="w-24 h-28 drop-shadow-[0_8px_16px_rgba(124,58,237,0.15)]">
                      <defs>
                        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          {levelVal >= 30 ? (
                            <>
                              <stop offset="0%" stopColor="#C084FC" />
                              <stop offset="100%" style={{ stopColor: 'var(--theme-accent)' }} />
                            </>
                          ) : levelVal >= 25 ? (
                            <>
                              <stop offset="0%" stopColor="#10B981" />
                              <stop offset="100%" stopColor="#047857" />
                            </>
                          ) : (
                            <>
                              <stop offset="0%" stopColor="#D4CFC9" />
                              <stop offset="100%" stopColor="#7E7871" />
                            </>
                          )}
                        </linearGradient>
                      </defs>
                      <path 
                        d="M 10 20 L 50 10 L 90 20 L 90 70 C 90 95, 50 115, 50 115 C 50 115, 10 95, 10 70 Z" 
                        fill="url(#shield-grad)" 
                        stroke="#FFFFFF" 
                        strokeWidth="3.5"
                      />
                      {/* Shield Center emblem (dynamic text of Level) */}
                      <text x="50" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="black" fontFamily="monospace">
                        {levelVal}
                      </text>
                      {/* Sub text badge */}
                      <text x="50" y="85" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.8" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                        LVL
                      </text>
                    </svg>
                    <span className="font-mono text-[9px] text-[#999999] uppercase tracking-widest mt-2">{activeRole.roleName} badge</span>
                  </div>

                  {/* Right sub-column: Unlock details card */}
                  <div className="md:col-span-8 space-y-4">
                    <div>
                      <span className="font-mono text-[10px] text-[#7C3AED] font-bold uppercase tracking-wide">
                        UNLOCKED DISCORD ROLE
                      </span>
                      <h4 className="font-sans text-xl font-black text-[#111111]" id="progression-role-name">
                        {activeRole.roleName}
                      </h4>
                    </div>

                    <p className="font-sans text-xs text-[#666666] leading-normal">
                      {activeRole.description}
                    </p>

                    {/* Bags Claim Payout estimate */}
                    <div className="p-3 bg-white border border-[#E5E5E5] rounded-sm flex justify-between items-center text-xs">
                      <span className="font-bold text-[#111111] uppercase tracking-wide">BAGS REWARD PAYOUT:</span>
                      {activeRole.roleName === 'Access Tier' ? (
                        <span className="font-mono text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-sm border border-amber-200 uppercase tracking-wider">
                          Unrevealed
                        </span>
                      ) : (
                        <span className="font-mono text-sm font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">
                          +{activeRole.bagsReward} Bags
                        </span>
                      )}
                    </div>

                    {/* Requirements check list */}
                    <div className="space-y-1.5 text-xs font-sans text-[#666666] border-t border-[#E5E5E5]/60 pt-3">
                      <span className="font-bold text-[#111111] block mb-1">UNLOCKED MILESTONE REQUIREMENTS:</span>
                      {activeRole.requirements.map((req, rid) => (
                        <div key={rid} className="flex gap-2 items-start leading-tight">
                          <span className="text-[#7C3AED]">✓</span>
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

            {/* Note */}
            <div className="mt-4 text-center font-mono text-[8px] text-[#CCCCCC]">
              *Discord chat levels are parsed via linked activity wallets under compliant rules.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
