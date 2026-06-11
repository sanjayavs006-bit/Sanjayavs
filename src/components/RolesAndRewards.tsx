import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Shield, Crown, HelpCircle, AlertTriangle, ArrowRight, Zap, Target } from 'lucide-react';
import { COMMUNITY_ROLES } from '../data/content';

export default function RolesAndRewards() {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState<number>(0);

  const roleCategories = [
    { name: 'Newbie', icon: '🌱' },
    { name: 'Vault Navigator', icon: '🧭' },
    { name: 'Lucky 17', icon: '🎰' },
    { name: 'Grindooor', icon: '⚙️' },
    { name: 'Access Tier', icon: '🔱' }
  ];

  const currentRole = COMMUNITY_ROLES[selectedRoleIndex];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header section Area */}
        <div className="max-w-3xl space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black">
            PAGE 5 // ECOSYSTEM PROGRESSION
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
            Roles & Progression Rewards
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Concrete Protocol is built on collaborative efforts. Walk through our detailed Level 1 to Level 30 progression path, and discover how educational contributors secure special community status and score Bag marks.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Roadmap Roadmap Header & Quick Milestones Row */}
        <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold uppercase tracking-wider block">PROGRESSION ROADMAP</span>
            <h3 className="font-sans text-lg font-black text-[#111111] uppercase tracking-tight">The Path of the Moai</h3>
          </div>

          {/* Interactive Steps Row */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-2">
            {roleCategories.map((role, idx) => {
              const isActive = selectedRoleIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedRoleIndex(idx)}
                  className={`p-4 rounded-sm border text-left cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-[#111111] text-white border-black shadow-sm' 
                      : 'bg-[#F8F7F5]/50 border-[#E5E5E5] hover:bg-white hover:border-[#CCCCCC]'
                  }`}
                >
                  <div className="flex justify-between items-center pb-2 border-b border-dashed border-[#E5E5E5]/45 mb-2">
                    <span className="font-mono text-[10px] tracking-tight text-[#999999] font-bold">STAGE 0{idx + 1}</span>
                    <span className="text-sm">{role.icon}</span>
                  </div>
                  <h4 className="font-sans text-xs font-black uppercase tracking-tight truncate">{role.name}</h4>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Role Breakdown Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRoleIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Main Badge Graphic & Description (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-10 space-y-6">
              
              <div className="flex gap-4 items-center">
                <div className="h-16 w-16 bg-[#7C3AED]/10 text-[#7C3AED] rounded-sm flex items-center justify-center text-2xl font-black font-mono shadow-inner border border-[#7C3AED]/20">
                  {roleCategories[selectedRoleIndex].icon}
                </div>
                <div>
                  <span className="font-mono text-[9px] text-[#7C3AED] uppercase tracking-wider font-bold">LEVEL MILESTONE // STAGE 0{selectedRoleIndex + 1}</span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">{currentRole.roleName}</h2>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs font-black text-[#111111] uppercase tracking-wider">Milestone Description</h4>
                <p className="font-sans text-sm text-[#666666] leading-relaxed">
                  {currentRole.description}
                </p>
                <p className="font-sans text-xs text-[#666666] leading-relaxed">
                  Each rank holds a key spot in the governance review cycle. Achieving these levels signals to peer moderators that your understanding of compounding liquid ctAssets, collateral safety vaults, and risk buffers meets our educational standards.
                </p>
              </div>

              {/* progression visual check */}
              <div className="p-5 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] text-[#999999] uppercase font-bold">Accumulative XP Tier Weight</span>
                  <span className="font-mono text-xs font-bold text-[#7C3AED]">Level {currentRole.level} Required</span>
                </div>
                <div className="w-full bg-[#E5E5E5] h-2 rounded-full overflow-hidden relative">
                  <div className="absolute left-0 h-full bg-[#7C3AED] rounded-full" style={{ width: `${(currentRole.level / 30) * 100}%` }}></div>
                </div>
                <div className="flex justify-between text-[10px] text-[#666666]">
                  <span>LEVEL 1</span>
                  <span>GOVERNANCE TOP (LEVEL 30)</span>
                </div>
              </div>

            </div>

            {/* Path Requirements & Rewards (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Rewards Box */}
              <div className="bg-white border-2 border-[#111111] rounded-sm p-6 sm:p-8 space-y-4 relative overflow-hidden">
                <span className="absolute -top-4 -right-4 text-6xl opacity-10">🎁</span>
                <span className="font-mono text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">GUARANTEED REWARDS</span>
                <h3 className="font-sans text-xl font-bold text-[#111111] uppercase tracking-tight">Ecosystem Reward Bags</h3>
                
                <div className="text-left space-y-1">
                  <span className="font-mono text-[9px] text-[#666666] block uppercase font-black">MARK TOTALS PAYOUT</span>
                  {currentRole.roleName === 'Access Tier' ? (
                    <div className="font-mono text-2xl font-bold text-amber-600 bg-amber-50 py-3 px-4 rounded-sm border border-amber-200 flex justify-between items-center uppercase tracking-wider">
                      <span>Unrevealed</span>
                      <span className="text-xs font-sans tracking-wide font-semibold text-amber-800">Undetermined</span>
                    </div>
                  ) : (
                    <div className="font-mono text-3xl font-black text-emerald-600 bg-emerald-50 py-2.5 px-4 rounded-sm border border-emerald-100 flex justify-between items-center">
                      <span>+{currentRole.bagsReward}</span>
                      <span className="text-xs font-sans tracking-wide font-bold uppercase text-emerald-800">BAGS COIN MARKS</span>
                    </div>
                  )}
                </div>

                <p className="font-sans text-[11px] text-[#666666] leading-normal pt-1">
                  Bags represent qualitative metrics verifying peer community status. Reaching Level {currentRole.level} qualifies your profile ledger to lock in this Bags allotment instantly upon manual review verification.
                </p>
              </div>

              {/* Requirements Box */}
              <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4 text-left">
                <span className="font-mono text-[9px] text-[#7C3AED] font-bold uppercase tracking-wider block">VERIFIED MILESTONE CRITERIA</span>
                <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">Active Requirements</h3>
                
                <div className="space-y-3 pt-2">
                  {currentRole.requirements.map((req, idx) => (
                    <div key={idx} className="flex gap-3 items-start text-xs text-[#666666] leading-relaxed">
                      <div className="h-5 w-5 bg-[#7C3AED]/10 text-[#7C3AED] rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold">
                        0{idx + 1}
                      </div>
                      <p>{req}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Informative Disclaimer */}
        <div className="p-4 bg-purple-50 border border-purple-100 rounded-sm text-xs text-[#7C3AED] leading-relaxed max-w-4xl font-mono flex items-start gap-3">
          <AlertTriangle className="w-4.5 h-4.5 text-[#7C3AED] shrink-0 mt-0.5" />
          <span>
            COMPLIANCE CLARIFICATION: Concrete Protocol's Progression system rewards community activities and educational outputs. Accumulating Bags or progressing from Stage 1 (Newbie) to Stage 5 (Access Tier) remains purely informational, and does not represent any financial stake, claimable asset pools, or token distribution structures.
          </span>
        </div>

      </div>
    </motion.div>
  );
}
