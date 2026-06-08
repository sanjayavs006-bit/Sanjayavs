import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
    <section id="how-it-works" className="py-14 sm:py-20 lg:py-28 bg-[#F8F7F5] border-t border-[#E5E5E5] px-6">
      <div className="max-w-7xl mx-auto">
        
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
                  className={`p-6 rounded-sm border text-left cursor-pointer transition-all duration-300 relative ${
                    isActive 
                      ? 'bg-white border-[#111111] shadow-sm scale-[1.02]' 
                      : 'border-[#E5E5E5] hover:bg-[#F3F1EE]/60'
                  }`}
                >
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
                            transition={{ duration: 0.3 }}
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
                
                {/* Connector lines inside visual engine */}
                <svg className="absolute inset-0 w-full h-full text-[#E5E5E5]" preserveAspectRatio="none">
                  <path d="M 120 80 L 120 260" stroke="#E5E5E5" strokeWidth="2" strokeDasharray="3 3" />
                  <path d="M 50 170 L 250 170" stroke="#E5E5E5" strokeWidth="2" strokeDasharray="3 3" />
                </svg>

                {/* Main Action flow visualizer */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex flex-col items-center"
                    id="flow-step-visual"
                  >
                    
                    {/* Visual 1: Deposits */}
                    {activeStep === 0 && (
                      <div className="space-y-6 text-center">
                        <div className="flex justify-center gap-4">
                          <div className="h-14 w-14 rounded-sm bg-white border border-[#E5E5E5] flex items-center justify-center font-mono font-bold text-xs shadow-xs text-[#111111]">
                            USDC
                          </div>
                          <div className="flex items-center text-[#7C3AED]">
                            ➡️
                          </div>
                          <div className="h-16 w-16 rounded-sm bg-[#7C3AED] flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-sm border border-[#7C3AED]/40">
                            <span>VAULT</span>
                            <span className="text-[8px] opacity-75">CONCRETE</span>
                          </div>
                        </div>
                        <div className="bg-white px-3.5 py-2.5 rounded-sm border border-[#E5E5E5] text-[11px] font-mono text-[#666666] inline-block shadow-xs">
                          LOCK_TRANSACTION_APPROVED // SIGNED
                        </div>
                      </div>
                    )}

                    {/* Visual 2: Mint Receipts */}
                    {activeStep === 1 && (
                      <div className="space-y-6 text-center">
                        <div className="flex justify-center gap-4 items-center">
                          <div className="h-14 w-14 rounded-sm bg-[#7C3AED] flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-sm">
                            <span>VAULT</span>
                          </div>
                          <div className="flex items-center text-[#7C3AED] animate-pulse">
                            ◀️ MINTING
                          </div>
                          <div className="h-16 w-16 rounded-full bg-white border-2 border-[#7C3AED] flex flex-col items-center justify-center text-[#7C3AED] font-mono font-bold text-[10px] shadow-sm">
                            <span>ctUSDC</span>
                            <span className="text-[7px] text-[#666666]">RECEIPT</span>
                          </div>
                        </div>
                        <div className="bg-white px-3.5 py-2.5 rounded-sm border border-purple-100 text-[11px] font-mono text-[#7C3AED] inline-block shadow-xs">
                          MINT_RECEIPT_SHARES_ISSUED_OK
                        </div>
                      </div>
                    )}

                    {/* Visual 3: Earn & Compounding */}
                    {activeStep === 2 && (
                      <div className="space-y-6 text-center w-full max-w-[280px]">
                        <div className="h-28 rounded-sm bg-white border border-[#E5E5E5] p-3 flex flex-col justify-between shadow-xs">
                          <div className="flex justify-between items-center text-[10px] font-mono text-[#666666] border-b pb-1.5">
                            <span>GROWTH LEDGER</span>
                            <span className="text-emerald-600 font-bold">APY ~14.8%</span>
                          </div>
                          <div className="flex justify-between items-center text-xs font-mono py-1.5">
                            <span>Conversion multiplier:</span>
                            <span className="font-bold text-[#111111]">1.00 ➡️ 1.15</span>
                          </div>
                          <div className="w-full bg-[#F3F1EE] h-1.5 rounded-sm overflow-hidden animate-pulse">
                            <motion.div 
                              className="bg-emerald-500 h-full"
                              initial={{ width: '0%' }}
                              animate={{ width: '75%' }}
                              transition={{ duration: 1.5 }}
                            />
                          </div>
                        </div>
                        <span className="font-sans text-[11px] text-[#666666] leading-relaxed block">
                          Yield is automatically bundled into the index. No action needed.
                        </span>
                      </div>
                    )}

                    {/* Visual 4: Rebalancing */}
                    {activeStep === 3 && (
                      <div className="space-y-6 text-center w-full max-w-[260px]">
                        <div className="flex justify-between items-center gap-4 relative">
                          <div className="h-12 w-20 rounded-sm bg-white border border-[#E5E5E5] text-[10px] font-mono flex items-center justify-center font-bold">
                            POOL A <br/> APR 11%
                          </div>
                          <motion.div 
                            className="bg-[#7C3AED]/10 text-[#7C3AED] p-2 rounded-full border border-[#7C3AED]/20"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                          >
                            <RefreshCw className="w-4 h-4" />
                          </motion.div>
                          <div className="h-12 w-20 rounded-sm bg-[#7C3AED]/10 border-2 border-[#7C3AED] text-[10px] font-mono flex items-center justify-center font-bold text-[#7C3AED]">
                            POOL B <br/> APR 15% *
                          </div>
                        </div>
                        <div className="bg-white p-2.5 rounded-sm border border-[#E5E5E5] text-[10px] font-mono text-[#666666] leading-tight">
                          VAULT_SCRIPT_TRIGGER: AUTO_REALLOCATE_FUNDS_TO_HIGH_RATE_OK
                        </div>
                      </div>
                    )}

                    {/* Visual 5: Withdraw */}
                    {activeStep === 4 && (
                      <div className="space-y-6 text-center">
                        <div className="flex justify-center gap-4 items-center">
                          <div className="h-14 w-14 rounded-full bg-white border border-[#7C3AED] flex flex-col items-center justify-center text-[#7C3AED] font-mono font-bold text-[10px] shadow-sm">
                            <span>ctUSDC</span>
                          </div>
                          <div className="flex items-center text-emerald-500 font-mono text-[10px]">
                            ◀️ SWAP BACK
                          </div>
                          <div className="h-16 w-16 rounded-sm bg-emerald-500 flex flex-col items-center justify-center text-white font-mono font-bold text-[10px] shadow-sm">
                            <span>USDC</span>
                            <span className="text-[7px] text-[#FFFFFF]/80">REDEEMED</span>
                          </div>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-3.5 py-2 text-[10px] font-mono inline-block rounded-sm">
                          REDEMPTION_COMPLETE // ACCRUED_YIELD_SETTLED_OK
                        </div>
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
