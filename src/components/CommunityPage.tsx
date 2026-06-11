import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Award, Shield, MessageSquare, Flame, CheckCircle, Share2, HelpCircle, Gift, BookOpen, ArrowRight } from 'lucide-react';

interface CommunityPageProps {
  onNavigatePage: (page: string) => void;
}

export default function CommunityPage({ onNavigatePage }: CommunityPageProps) {
  const [checkedIn, setCheckedIn] = useState<boolean>(false);
  const [streakCount, setStreakCount] = useState<number>(13);
  const [referralCode, setReferralCode] = useState<string>('');
  const [referralCreated, setReferralCreated] = useState<boolean>(false);
  const [referralList, setReferralList] = useState<string[]>(['alex_ct_vault', 'moai_collector_42']);

  const executeCheckIn = () => {
    if (!checkedIn) {
      setCheckedIn(true);
      setStreakCount(prev => prev + 1);
    }
  };

  const generateReferre = (e: FormEvent) => {
    e.preventDefault();
    if (referralCode.trim().length > 2) {
      setReferralCreated(true);
      setReferralList(prev => [...prev, referralCode]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-12 px-6"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="max-w-3xl text-left space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black">
            CHAPTER 04 // COLLECTIVE ECOSYSTEM
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
            Concrete Community Hub
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            The heart of Concrete is our contributor ecosystem. We reward educational content creation, systemic engagement, and helpful peer Q&As through clear XP and milestone rewards.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Quick Sub-Navigation Menu Cards to Pages 5, 6, Rules, Contributor Guide */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4">
          <button 
            onClick={() => onNavigatePage('roles-rewards')}
            className="p-5 bg-white border border-[#E5E5E5] rounded-sm text-left hover:border-[#7C3AED] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <Award className="w-5 h-5 text-[#7C3AED]" />
              <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">Roles & Rewards</h4>
              <p className="font-sans text-[10px] text-[#666666] leading-snug">Inspect the Level 1-40 progression roadmap.</p>
            </div>
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 mt-4">
              OPEN PAGE <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button 
            onClick={() => onNavigatePage('weekly-articles')}
            className="p-5 bg-white border border-[#E5E5E5] rounded-sm text-left hover:border-[#7C3AED] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <BookOpen className="w-5 h-5 text-[#7C3AED]" />
              <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">Weekly Articles</h4>
              <p className="font-sans text-[10px] text-[#666666] leading-snug">Learn about peer-reviewed content rewards.</p>
            </div>
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 mt-4">
              OPEN PAGE <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button 
            onClick={() => onNavigatePage('contributor-guide')}
            className="p-5 bg-white border border-[#E5E5E5] rounded-sm text-left hover:border-[#7C3AED] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <Users className="w-5 h-5 text-[#7C3AED]" />
              <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">Contributor Guide</h4>
              <p className="font-sans text-[10px] text-[#666666] leading-snug">Draft and publish rules for social platforms.</p>
            </div>
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 mt-4">
              OPEN PAGE <ArrowRight className="w-3 h-3" />
            </span>
          </button>

          <button 
            onClick={() => onNavigatePage('community-rules')}
            className="p-5 bg-white border border-[#E5E5E5] rounded-sm text-left hover:border-[#7C3AED] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <Shield className="w-5 h-5 text-[#7C3AED]" />
              <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">Community Rules</h4>
              <p className="font-sans text-[10px] text-[#666666] leading-snug">Understand our communication rules & values.</p>
            </div>
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 mt-4">
              OPEN PAGE <ArrowRight className="w-3 h-3" />
            </span>
          </button>
        </div>

        {/* Bento Grid layout of Community Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contributor & XP Systems (Left Column) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* Contributor System Description */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4">
              <span className="font-mono text-[9px] text-[#7C3AED] font-black uppercase tracking-wider block">01 // CONTRIBUTOR DESIGN</span>
              <h2 className="font-sans text-xl sm:text-2xl font-bold uppercase text-[#111111] tracking-tight">
                Architectural Contribution Framework
              </h2>
              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                Rather than encouraging rapid hype-farming, Concrete has engineered a professional contributor hierarchy. We reward systematic education. Every time a member writes an in-depth thread on X, details a Medium case study explaining vault rebalancing, or supports newcomers inside our Discord channels, they are recognized.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm">
                  <Flame className="w-4 h-4 text-orange-500 mb-2" />
                  <h4 className="font-sans text-xs font-bold text-[#111111] uppercase">Activity Streak</h4>
                  <p className="font-sans text-[10px] text-[#666666] mt-1 leading-normal">Tracked via continuous block index calculations.</p>
                </div>
                <div className="p-4 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm">
                  <Shield className="w-4 h-4 text-[#7C3AED] mb-2" />
                  <h4 className="font-sans text-xs font-bold text-[#111111] uppercase">Moderator Vet</h4>
                  <p className="font-sans text-[10px] text-[#666666] mt-1 leading-normal">Peer review ensures zero automated spam qualifies.</p>
                </div>
                <div className="p-4 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm">
                  <Award className="w-4 h-4 text-emerald-500 mb-2" />
                  <h4 className="font-sans text-xs font-bold text-[#111111] uppercase">XP Accrual</h4>
                  <p className="font-sans text-[10px] text-[#666666] mt-1 leading-normal">15-20 XP per high-quality technical response.</p>
                </div>
              </div>
            </div>

            {/* Interactive Daily Check-In Streak Widget */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4">
              <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
                <div>
                  <span className="font-mono text-[9px] text-[#7C3AED] font-black uppercase tracking-wider block">02 // STREAK STABILITY</span>
                  <h2 className="font-sans text-lg sm:text-xl font-bold uppercase text-[#111111] tracking-tight">
                    Daily Proof-of-Presence Check-in
                  </h2>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 text-orange-600 rounded-sm font-mono text-xs font-bold">
                  <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span>{streakCount} DAY STREAK</span>
                </div>
              </div>

              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                Unlock continuous loyalty multipliers by proving presence. Maintain a consecutive 14-day check-in streak to lock in a +75 reward Bags bonus. Check-ins can be executed once every 24 hours.
              </p>

              <div className="p-5 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-left space-y-1">
                  <span className="font-mono text-[10px] text-[#999999] uppercase font-bold">LAST SIGN-IN INDEX</span>
                  <p className="font-sans text-xs font-bold text-[#111111]">
                    {checkedIn ? 'PRESENCE SECURED FOR TODAY // INDEX OK' : 'PRESENCE REQUIRED // SIGN-IN PENDING'}
                  </p>
                </div>
                
                <button
                  onClick={executeCheckIn}
                  disabled={checkedIn}
                  className={`px-6 py-3 rounded-sm font-sans text-xs font-bold tracking-tight uppercase flex items-center gap-2 cursor-pointer transition-all ${
                    checkedIn 
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold' 
                      : 'bg-[#111111] text-white hover:bg-black'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {checkedIn ? 'Check-in Completed' : 'Execute Check-in'}
                </button>
              </div>

              <div className="flex gap-1.5 justify-center pt-2">
                {Array.from({ length: 14 }).map((_, idx) => {
                  const isActive = idx < streakCount;
                  const isToday = idx === streakCount - 1 && checkedIn;
                  return (
                    <div 
                      key={idx} 
                      className={`h-6 w-6 rounded-sm border flex items-center justify-center font-mono text-[9px] font-bold ${
                        isToday 
                          ? 'bg-emerald-500 border-emerald-600 text-white animate-pulse' 
                          : isActive 
                            ? 'bg-orange-500 border-orange-600 text-white' 
                            : 'bg-white border-[#E5E5E5] text-[#999999]'
                      }`}
                      title={`${idx + 1} Day`}
                    >
                      {idx + 1}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Referrals Generator */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4">
              <span className="font-mono text-[9px] text-[#7C3AED] font-black uppercase tracking-wider block">03 // INTRODUCTIONS</span>
              <h2 className="font-sans text-xl sm:text-2xl font-bold uppercase text-[#111111] tracking-tight">
                Referral Distribution Network
              </h2>
              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                Every member has a custom, cryptographic connection path. Share your unique code when onboarding community peers. When your guests achieve milestone Level 10, both parties claim +25 Bags instantly.
              </p>

              <form onSubmit={generateReferre} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input 
                  type="text"
                  placeholder="Enter custom referral alias (e.g. moai_fan_99)"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                  disabled={referralCreated}
                  className="flex-1 px-4 py-3 border border-[#E5E5E5] rounded-sm text-xs font-mono text-[#111111] focus:outline-none focus:border-[#7C3AED] placeholder-[#999999]"
                />
                <button 
                  type="submit"
                  disabled={referralCreated || referralCode.trim().length <= 2}
                  className="px-6 py-3 bg-[#111111] hover:bg-black text-white font-sans text-xs font-bold uppercase rounded-sm disabled:opacity-50 cursor-pointer"
                >
                  Create Code
                </button>
              </form>

              {referralCreated && (
                <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-sm font-mono flex justify-between items-center">
                  <span>Cryptographic referral active: <strong className="text-emerald-900">CONCRETE_REF_{referralCode.toUpperCase()}_OK</strong></span>
                  <span className="text-[10px] font-sans font-bold bg-white px-2 py-0.5 border border-emerald-200 rounded">ACTIVE</span>
                </div>
              )}

              <div className="space-y-2 pt-2 text-left">
                <span className="font-mono text-[9px] text-[#999999] font-bold uppercase block">Your Active Guest List // REFERRALS</span>
                <div className="flex flex-wrap gap-2">
                  {referralList.map((ref, idx) => (
                    <span key={idx} className="bg-[#F8F7F5] border border-[#E5E5E5] px-2.5 py-1 rounded-sm text-xs font-mono text-[#666666] flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-[#7C3AED]" />
                      {ref}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* XP & Bags System Explanation (Right Sidebar) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            
            {/* The XP Calculation card */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 space-y-4">
              <span className="font-mono text-[9px] text-purple-600 font-bold uppercase tracking-wider block">METRIC ENGINE</span>
              <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">The XP Engine</h3>
              
              <div className="space-y-3.5 text-xs text-[#666666]">
                <div className="flex justify-between items-center border-b border-[#F3F1EE] pb-2">
                  <span>Discord text answers</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-1 rounded">+15-20 XP</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#F3F1EE] pb-2">
                  <span>Feedback submission</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-1 rounded">+100 XP</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#F3F1EE] pb-2">
                  <span>Approved article draft</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-1 rounded">+400 XP</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span>Moai peer vote nomination</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-1 rounded">+1000 XP</span>
                </div>
              </div>
              <div className="pt-2">
                <span className="font-mono text-[8px] text-[#CCCCCC] uppercase block">PROCESSED UNDER SECURE ALGORITHMS</span>
              </div>
            </div>

            {/* The Bags System card */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 space-y-4">
              <span className="font-mono text-[9px] text-purple-600 font-bold uppercase tracking-wider block">REWARD LEDGER</span>
              <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">What Are Bags?</h3>
              <p className="font-sans text-xs text-[#666666] leading-relaxed">
                Bags are informational ecosystem score units. Accumulating Bags tracks a contributor's cumulative value-add footprint within Concrete Protocol. Higher Bags totals help secure premium prestige roles and developer accesses.
              </p>
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-sm text-xs font-mono text-[#7C3AED] leading-snug">
                ⚠️ SYSTEM REMINDER: This is purely educational. No token claim, connection of hot wallets, or financial asset staking models reside here.
              </div>
            </div>

            {/* Community Growth card */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 space-y-4">
              <span className="font-mono text-[9px] text-[#999999] font-bold uppercase tracking-widest block">ECOSYSTEM HEIGHT</span>
              <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">Growth Index</h3>
              
              <div className="space-y-2">
                <div className="w-full bg-[#F3F1EE] h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-[#7C3AED] rounded-full w-[84%]"></div>
                </div>
                <div className="flex justify-between text-[10px] font-sans text-[#666666]">
                  <span>ACTIVE REVIEWS // 84k</span>
                  <span className="font-bold">TARGET: 100k</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
