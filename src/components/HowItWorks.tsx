import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { Landmark, ArrowUpRight, ShieldCheck, Compass, CheckCircle2, TrendingUp, RefreshCw, Pocket } from 'lucide-react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      index: 1,
      title: 'Deposit Primary Assets',
      tagline: 'Initiate educational capital routing.',
      description: 'You select a standard baseline asset (e.g. USDC or EURC) and route it securely to the automated Concrete Vault smart contract. Capital remains fully covered under secure contracts.',
      icon: Landmark,
      color: 'text-[#7C3AED]'
    },
    {
      index: 2,
      title: 'Receive liquid ctAssets',
      tagline: 'Secure immediate receipts of deposit.',
      description: 'The smart contract instantly mints and issues you equivalent yield-bearing ctAssets (e.g., ctUSDC). These shares represent your specific fraction of the vault capital pool.',
      icon: Pocket,
      color: 'text-[#7C3AED]'
    },
    {
      index: 3,
      title: 'Yield Accrues Instantly',
      tagline: 'Linear asset expansion through index multipliers.',
      description: 'The underlying vault aggregates your deposits and connects to highly-efficient yield operations. Accrued earnings are directly added back to the pool, steadily boosting the ctAsset conversion Index.',
      icon: TrendingUp,
      color: 'text-amber-500'
    },
    {
      index: 4,
      title: 'Automated Portfolio Rebalancing',
      tagline: '24/7 gas-conscious allocation scripts.',
      description: 'Our rebalancing systems scan multiple money markets for shifts in interest rates. Whenever a higher rate is found, assets are securely rebalanced to maximize returns without manual efforts.',
      icon: RefreshCw,
      color: 'text-[#7C3AED]'
    },
    {
      index: 5,
      title: 'Instant Redemptions & Withdrawals',
      tagline: 'Complete flexibility with no locking friction.',
      description: 'Whenever you choose to exit, return your ctAssets to the vault contracts. The contract de-allocates your assets and returns your primary deposits plus all compounded yields instantly.',
      icon: CheckCircle2,
      color: 'text-emerald-500'
    }
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] border-t border-[#E5E5E5] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 04 // HOW IT WORKS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            On-Chain Asset Pathway
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Dynamic Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: The Vertical Stepper Content */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activeStep === idx;
              
              return (
                <div
                  key={step.index}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-sm border text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isActive 
                      ? 'bg-white border-[#111111] shadow-sm scale-[1.02]' 
                      : 'border-[#E5E5E5] hover:bg-[#F3F1EE]/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStepIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#7C3AED]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <div className="flex items-start gap-4">
                    {/* Stepper Index badge */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                      isActive ? 'bg-[#7C3AED] text-white' : 'bg-[#E5E5E5]/60 text-[#666666]'
                    }`}>
                      0{step.index}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-sans text-sm font-bold text-[#111111]">
                          {step.title}
                        </h4>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        )}
                      </div>
                      
                      <span className="font-sans text-[11px] text-[#7C3AED] block uppercase tracking-wider font-semibold">
                        {step.tagline}
                      </span>

                      {/* Expandable paragraphs matching current state */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="font-sans text-xs text-[#666666] leading-relaxed pt-2"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Block: Interactive Visual Flowchart Mapping the selected Step */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border border-[#E5E5E5] bg-white p-6 sm:p-10 shadow-xs relative overflow-hidden flex flex-col items-center">
              
              <div className="absolute top-4 left-4 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#7C3AED]" />
                <span className="font-mono text-[9px] text-[#999999] tracking-widest uppercase">
                  ACTIVE FLOWMAP // STATE // STEP 0{activeStep + 1}
                </span>
              </div>

              {/* Dynamic Diagram Visual Container */}
              <div className="w-full h-[340px] rounded-sm bg-[#F8F7F5] border border-[#E5E5E5] flex flex-col items-center justify-center p-6 relative overflow-hidden mt-6">
                
                {/* Connector lines inside visual engine with dynamic active flow motions */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                  {/* Vertical Base Line */}
                  <path d="M 120 80 L 120 260" stroke="#E1DFDA" strokeWidth="1.5" />
                  {/* Vertical Flow Motion */}
                  <motion.path 
                    d="M 120 80 L 120 260" 
                    stroke="#7C3AED" 
                    strokeWidth="2.5" 
                    strokeDasharray="8 12" 
                    animate={{ strokeDashoffset: [0, -40] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                    className="opacity-70"
                  />
                  
                  {/* Horizontal Base Line */}
                  <path d="M 50 170 L 250 170" stroke="#E1DFDA" strokeWidth="1.5" />
                  {/* Horizontal Flow Motion */}
                  <motion.path 
                    d="M 50 170 L 250 170" 
                    stroke="#7C3AED" 
                    strokeWidth="2.5" 
                    strokeDasharray="8 12" 
                    animate={{ strokeDashoffset: [0, 40] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                    className="opacity-70"
                  />
                </svg>

                {/* Main Action flow visualizer */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="w-full flex flex-col items-center"
                    id="flow-step-visual"
                  >
                    
                    {/* Visual 1: Deposits */}
                    {activeStep === 0 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <div className="flex justify-center items-center gap-4 relative py-2">
                          {/* USDC Sender */}
                          <motion.div 
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 100 }}
                            className="h-14 w-14 rounded-sm bg-white border border-[#E5E5E5] flex flex-col items-center justify-center font-mono font-bold text-xs shadow-xs text-[#111111] relative z-10"
                          >
                            <span className="text-[10px] text-[#7C3AED]">💰</span>
                            <span>USDC</span>
                          </motion.div>

                          {/* Interactive Flow Indicator */}
                          <div className="flex-1 h-1 bg-[#E5E5E5] relative rounded-full overflow-hidden shrink-0 min-w-[60px]">
                            <motion.div 
                              className="absolute top-0 bottom-0 left-0 bg-[#7C3AED] w-4 rounded-full"
                              animate={{ x: [-16, 80] }}
                              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                            />
                          </div>

                          {/* Vault Receiver */}
                          <motion.div 
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            className="h-16 w-16 rounded-sm bg-[#7C3AED] flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-sm border border-[#7C3AED]/40 relative z-10"
                          >
                            <span>VAULT</span>
                            <span className="text-[8px] opacity-75">CONCRETE</span>
                          </motion.div>
                        </div>
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white px-3.5 py-2.5 rounded-sm border border-[#E5E5E5] text-[10px] font-mono text-[#666666] inline-block shadow-xs"
                        >
                          LOCK_TRANSACTION_APPROVED // SIGNED
                        </motion.div>
                      </div>
                    )}

                    {/* Visual 2: Mint Receipts */}
                    {activeStep === 1 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <div className="flex justify-center items-center gap-4 relative py-2">
                          {/* Vault */}
                          <div className="h-14 w-14 rounded-sm bg-[#7C3AED] flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-sm">
                            <span>VAULT</span>
                          </div>

                          {/* Reverse Flow Indicator */}
                          <div className="flex-1 h-1 bg-[#E5E5E5] relative rounded-full overflow-hidden shrink-0 min-w-[60px]">
                            <motion.div 
                              className="absolute top-0 bottom-0 right-0 bg-[#7C3AED] w-4 rounded-full"
                              animate={{ x: [16, -80] }}
                              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                            />
                          </div>

                          {/* Receipt Token with continuous rotate entry and dynamic shadow glow */}
                          <motion.div 
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 120, damping: 15 }}
                            className="h-16 w-16 rounded-full bg-white border-2 border-[#7C3AED] flex flex-col items-center justify-center text-[#7C3AED] font-mono font-bold text-[10px] shadow-md relative"
                          >
                            <motion.span 
                              animate={{ y: [-1, 1, -1] }} 
                              transition={{ repeat: Infinity, duration: 2 }}
                            >
                              ctUSDC
                            </motion.span>
                            <span className="text-[6px] text-[#666666] font-bold">SHARES</span>
                          </motion.div>
                        </div>
                        <motion.div 
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="bg-white px-3.5 py-2.5 rounded-sm border border-purple-100 text-[10px] font-mono text-[#7C3AED] inline-block shadow-xs"
                        >
                          MINT_RECEIPT_SHARES_ISSUED_OK
                        </motion.div>
                      </div>
                    )}

                    {/* Visual 3: Earn & Compounding */}
                    {activeStep === 2 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <motion.div 
                          initial={{ y: 15, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ type: "spring" }}
                          className="h-32 rounded-sm bg-white border border-[#E5E5E5] p-3 flex flex-col justify-between shadow-xs relative"
                        >
                          <div className="flex justify-between items-center text-[10px] font-mono text-[#666666] border-b pb-1.5">
                            <span>GROWTH LEDGER</span>
                            <motion.span 
                              animate={{ scale: [1, 1.05, 1], color: ["#10B981", "#059669", "#10B981"] }}
                              transition={{ repeat: Infinity, duration: 1.5 }}
                              className="font-bold text-emerald-600"
                            >
                              APY ~14.8%
                            </motion.span>
                          </div>
                          
                          {/* Capital Compound Simulation */}
                          <div className="flex justify-between items-center text-xs font-mono py-1">
                            <span>Index multiplier:</span>
                            <div className="flex gap-1.5 items-center font-bold text-[#111111]">
                              <span>1.00</span>
                              <span className="text-purple-400">➡️</span>
                              <motion.span
                                animate={{ opacity: [0.7, 1, 0.7] }}
                                transition={{ repeat: Infinity, duration: 1.8 }}
                              >
                                1.15
                              </motion.span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="w-full bg-[#F3F1EE] h-2 rounded-sm overflow-hidden relative">
                              <motion.div 
                                className="bg-emerald-500 h-full rounded-sm"
                                initial={{ width: '0%' }}
                                animate={{ width: '85%' }}
                                transition={{ duration: 2, ease: "easeOut" }}
                              />
                            </div>
                            <div className="flex justify-between text-[8px] font-mono text-[#999999]">
                              <span>PRINCIPAL</span>
                              <span>ACCRUED YIELD (+15%)</span>
                            </div>
                          </div>
                        </motion.div>
                        <span className="font-sans text-[11px] text-[#666666] leading-relaxed block">
                          Yield is automatically bundled into ctAsset shares.
                        </span>
                      </div>
                    )}

                    {/* Visual 4: Rebalancing */}
                    {activeStep === 3 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <div className="flex justify-between items-center gap-3 relative py-2">
                          {/* Pool A */}
                          <motion.div 
                            animate={{ opacity: [1, 0.6, 1], scale: [1, 0.96, 1] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="h-14 w-24 rounded-sm bg-white border border-[#E5E5E5] text-[10px] font-mono flex flex-col items-center justify-center"
                          >
                            <span className="text-red-500 font-bold">POOL A</span>
                            <span className="text-[#666666] text-[9px]">APR: 11%</span>
                          </motion.div>

                          {/* Rebalancing Particle Transfer Engine */}
                          <div className="flex-1 flex flex-col justify-center items-center gap-1">
                            <motion.div 
                              className="bg-[#7C3AED]/10 text-[#7C3AED] p-1.5 rounded-full border border-[#7C3AED]/20 shadow-xs"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                            </motion.div>
                            
                            <div className="w-full h-1 bg-[#F3F1EE] rounded-full relative overflow-hidden">
                              <motion.div 
                                className="absolute bg-[#7C3AED] w-3 h-full rounded-full"
                                animate={{ x: [-8, 64] }}
                                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                              />
                            </div>
                          </div>

                          {/* Pool B */}
                          <motion.div 
                            animate={{ scale: [1, 1.05, 1], borderColor: ["#7C3AED", "#E5E5E5", "#7C3AED"] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="h-14 w-24 rounded-sm bg-[#7C3AED]/10 border-2 border-[#7C3AED] text-[10px] font-mono flex flex-col items-center justify-center text-[#7C3AED]"
                          >
                            <span className="font-bold">POOL B</span>
                            <span className="text-[9px] font-bold">APR: 15% ★</span>
                          </motion.div>
                        </div>
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="bg-white p-2.5 rounded-sm border border-[#E5E5E5] text-[9px] font-mono text-[#666666] leading-tight"
                        >
                          VAULT_SCRIPT_TRIGGER: REALLOCATE_FUNDS_TO_HIGH_RATE_OK
                        </motion.div>
                      </div>
                    )}

                    {/* Visual 5: Withdraw */}
                    {activeStep === 4 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <div className="flex justify-center items-center gap-4 relative py-2">
                          {/* Shares ctUSDC */}
                          <motion.div 
                            animate={{ scale: [1, 0.9, 1] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="h-14 w-14 rounded-full bg-white border border-[#7C3AED] flex flex-col items-center justify-center text-[#7C3AED] font-mono font-bold text-[10px] shadow-sm shrink-0"
                          >
                            <span>ctUSDC</span>
                          </motion.div>

                          {/* Transfer Flow back to sender */}
                          <div className="flex-1 h-1 bg-[#E5E5E5] relative rounded-full overflow-hidden shrink-0 min-w-[60px]">
                            <motion.div 
                              className="absolute top-0 bottom-0 right-0 bg-[#10B981] w-4 rounded-full"
                              animate={{ x: [16, -80] }}
                              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            />
                          </div>

                          {/* Redeemed USDC with high tactile scale jump in */}
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 140 }}
                            className="h-16 w-16 rounded-sm bg-[#10B981] flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-md border border-[#10B981]/50 shrink-0"
                          >
                            <span>USDC</span>
                            <span className="text-[7px] text-white/90">REDEEMED</span>
                          </motion.div>
                        </div>
                        <motion.div 
                          className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-3.5 py-2 text-[9px] font-mono inline-block rounded-sm shadow-xs"
                          animate={{ scale: [1, 1.02, 1] }}
                          transition={{ repeat: Infinity, duration: 3 }}
                        >
                          REDEMPTION_COMPLETE // ACCRUED_YIELD_SETTLED_OK
                        </motion.div>
                      </div>
                    )}

                  </motion.div>
                </AnimatePresence>

              </div>

              {/* Caption explanation */}
              <div className="w-full text-left mt-2 border-t border-[#E5E5E5] pt-4">
                <span className="font-mono text-[9px] text-[#666666] uppercase font-bold tracking-widest">
                  FIG 4.2 // TRANSITION MAP
                </span>
                <p className="font-sans text-xs text-[#666666] mt-1 leading-relaxed">
                  Learn exactly how funds navigate key steps of automated optimization on the blockchain. Click on any steps inside the active list module to change visual routing models.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
