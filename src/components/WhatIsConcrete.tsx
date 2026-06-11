import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { Compass, Eye, ShieldAlert, Cpu, Layers } from 'lucide-react';

export default function WhatIsConcrete() {
  const [activeTab, setActiveTab] = useState<'overview' | 'mission' | 'vision' | 'need'>('overview');

  const themeColors = {
    overview: {
      accent: "#7C3AED",
      bgLight: "bg-[#7C3AED]/10",
      border: "border-[#7C3AED]",
      textAccent: "text-[#7C3AED]",
      gradient: "from-[#7C3AED] to-purple-600"
    },
    mission: {
      accent: "#059669",
      bgLight: "bg-[#059669]/15",
      border: "border-[#059669]",
      textAccent: "text-[#059669]",
      gradient: "from-[#059669] to-emerald-600"
    },
    vision: {
      accent: "#2563EB",
      bgLight: "bg-[#2563EB]/15",
      border: "border-[#2563EB]",
      textAccent: "text-[#2563EB]",
      gradient: "from-[#2563EB] to-cyan-500"
    },
    need: {
      accent: "#DC2626",
      bgLight: "bg-[#DC2626]/12",
      border: "border-[#DC2626]",
      textAccent: "text-[#DC2626]",
      gradient: "from-[#DC2626] to-rose-600"
    }
  };

  const tabTransitions = {
    overview: {
      initial: { opacity: 0, y: 15 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -15 },
      transition: { type: "spring", stiffness: 280, damping: 25 }
    },
    mission: {
      initial: { opacity: 0, scale: 0.94, x: -20 },
      animate: { opacity: 1, scale: 1, x: 0 },
      exit: { opacity: 0, scale: 0.94, x: 20 },
      transition: { type: "spring", stiffness: 380, damping: 22 }
    },
    vision: {
      initial: { opacity: 0, filter: "blur(6px)", y: 5 },
      animate: { opacity: 1, filter: "blur(0px)", y: 0 },
      exit: { opacity: 0, filter: "blur(6px)", y: -5 },
      transition: { duration: 0.35, ease: "easeOut" }
    },
    need: {
      initial: { opacity: 0, x: 30, rotate: -0.5 },
      animate: { opacity: 1, x: 0, rotate: 0 },
      exit: { opacity: 0, x: -30, rotate: 0.5 },
      transition: { type: "spring", stiffness: 320, damping: 18 }
    }
  };

  const particle1Animate = {
    overview: {
      x: [40, 95, 95, 230],
      y: [160, 160, 65, 160],
      opacity: [0, 1, 1, 0]
    },
    mission: {
      x: [40, 95, 95, 230],
      y: [160, 160, 65, 160],
      opacity: [1, 1, 1, 1],
      scale: [1, 1.4, 1.4, 1]
    },
    vision: {
      x: [40, 95, 180, 230],
      y: [160, 160, 65, 160],
      opacity: [0, 1, 1, 0],
      scale: [1, 1.6, 2, 1]
    },
    need: {
      x: [40, 95, 40, 95, 230],
      y: [160, 160, 160, 160, 160],
      opacity: [0, 1, 0.7, 1, 0]
    }
  };

  const particle2Animate = {
    overview: {
      x: [40, 95, 95, 230],
      y: [160, 160, 255, 160],
      opacity: [0, 1, 1, 0]
    },
    mission: {
      x: [40, 95, 95, 230],
      y: [160, 160, 255, 160],
      opacity: [1, 1, 1, 1],
      scale: [1, 1.4, 1.4, 1]
    },
    vision: {
      x: [40, 95, 180, 230],
      y: [160, 160, 255, 160],
      opacity: [0, 1, 1, 0],
      scale: [1, 1.6, 2, 1]
    },
    need: {
      x: [95, 180, 95, 180, 230],
      y: [160, 255, 160, 255, 160],
      opacity: [0, 1, 0.8, 1, 0]
    }
  };

  const currentTheme = themeColors[activeTab];

  const content = {
    overview: {
      title: "Protocol Overview",
      subtitle: "Unified capital architecture for modern finance.",
      text: [
        "Concrete Protocol is a next-generation DeFi infrastructure platform designed to simplify how retail users and institutions access on-chain yield opportunities.",
        "Rather than requiring users to manually manage positions across multiple platforms, Concrete automates strategy execution, yield optimization, and risk management through a single, professionally secured vault layer.",
        "By combining automated yield balancing, liquidation safeguard parameters, and qualified custodial integration, Concrete establishes a resilient, bulletproof intermediary for decentralized markets."
      ],
      icon: Compass
    },
    mission: {
      title: "Our Mission",
      subtitle: "Complexity simplified. Capital protected.",
      text: [
        "To break down complex multi-step DeFi procedures into a straightforward, single-action asset deployment experience.",
        "We believe that high-quality automated optimization should be accessible to everyone—from solo individuals checking in daily to institutional funds deploying treasury reserves.",
        "Our mission is to establish the ultimate capital-protective transport layers for digital finance, ensuring users optimize yields safely without manual overhead."
      ],
      icon: Cpu
    },
    vision: {
      title: "Our Vision",
      subtitle: "The infrastructure connecting legacy and decentralized finance.",
      text: [
        "Concrete envisions a frictionless financial system where physical custody institutions and open-ledger yield generation work in absolute synergy.",
        "The future of asset management relies on modular code that coordinates yield routing under severe security bounds, hiding execution complexity entirely from the transacting layer.",
        "We are building the definitive standard protocol where global capitals anchor, generate yield, borrow safely, and settle cleanly."
      ],
      icon: Eye
    },
    need: {
      title: "Why Concrete Exists",
      subtitle: "Resolving manual exhaustion and exposure.",
      text: [
        "DeFi offers high returns, but managing them requires constant active supervision. Rates fluctuate, bridges suffer exploits, and high-frequency gas fees eat up raw profits.",
        "Borrowers continuously sit on the edge of devastating liquidations due to unexpected overnight market drawdowns.",
        "Concrete acts as an automated protective shield. It handles rebalancing, channels interest to support collateral safety margins, and operates 24/7 on your behalf."
      ],
      icon: ShieldAlert
    }
  };

  return (
    <section id="about" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] border-y border-[#E5E5E5] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-300" style={{ color: currentTheme.accent }}>
            CHAPTER 01 // OVERVIEW // STEP {activeTab === 'overview' ? '01' : activeTab === 'mission' ? '02' : activeTab === 'vision' ? '03' : '04'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            What is Concrete Protocol?
          </h2>
          <div className="h-1 w-12 mt-6 transition-all duration-500" style={{ backgroundColor: currentTheme.accent, width: activeTab === 'mission' ? '70px' : activeTab === 'vision' ? '90px' : activeTab === 'need' ? '110px' : '48px' }}></div>
        </div>

        {/* Dynamic Dual Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Tab Menu & Explanation Content */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Minimal Horizontal Sidebar Selector (Notion-inspired) */}
            <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-2">
              {(Object.keys(content) as Array<keyof typeof content>).map((key) => {
                const TabIcon = content[key].icon;
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-t-sm font-sans text-xs font-bold tracking-tight transition-all duration-300 relative cursor-pointer ${
                      isActive 
                        ? 'text-[#111111]' 
                        : 'text-[#666666] hover:text-[#111111] hover:bg-[#F3F1EE]'
                    }`}
                  >
                    <TabIcon className="w-4 h-4 transition-colors duration-300" style={{ color: isActive ? currentTheme.accent : '#666666' }} />
                    {content[key].title}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px]"
                        style={{ backgroundColor: currentTheme.accent }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Content Display */}
            <div className="min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={tabTransitions[activeTab].initial}
                  animate={tabTransitions[activeTab].animate}
                  exit={tabTransitions[activeTab].exit}
                  transition={tabTransitions[activeTab].transition}
                  className="flex flex-col text-left"
                >
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] mb-2">
                    {content[activeTab].title}
                  </h3>
                  <p className="font-sans text-sm font-semibold mb-6 transition-colors duration-300" style={{ color: currentTheme.accent }}>
                    {content[activeTab].subtitle}
                  </p>
                  
                  <div className="flex flex-col gap-4 text-sm font-sans text-[#666666] leading-relaxed">
                    {content[activeTab].text.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Block: Image Placeholder & High-end Infrastructure Diagram */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-sm border border-[#E5E5E5] bg-white p-6 sm:p-8 shadow-xs relative overflow-hidden flex flex-col items-center">
              
              {/* Abstract Financial Infrastructure Visualization */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 z-20">
                <Layers className="w-3.5 h-3.5 transition-colors duration-300" style={{ color: currentTheme.accent }} />
                <span className="font-mono text-[10px] text-[#999999] tracking-widest uppercase">
                  INFRASTRUCTURE ROUTE GRAPH
                </span>
              </div>

              {/* Diagram Stage */}
              <div className="w-full h-[280px] sm:h-[320px] flex items-center justify-center relative bg-[#F8F7F5]/50 rounded-sm border border-[#E5E5E5]/60 overflow-hidden my-4">
                
                {/* Simulated Grid wires */}
                <svg className="absolute inset-0 w-full h-full text-[#E5E5E5]" preserveAspectRatio="none">
                  {/* Paths representing automated code workflows syncing nodes */}
                  <motion.path 
                    d="M 40 160 Q 110 80, 180 160 T 320 160" 
                    fill="none" 
                    stroke="#D4D4D8" 
                    strokeWidth="1.5" 
                    strokeDasharray="4 4"
                  />
                  <motion.path 
                    key={`wire-${activeTab}`}
                    d="M 40 160 Q 110 240, 180 160 T 320 160" 
                    fill="none" 
                    stroke={currentTheme.accent} 
                    strokeWidth="1.75" 
                    opacity="0.45"
                    strokeDasharray="6 4"
                    animate={{
                      strokeDashoffset: [0, -40]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: activeTab === 'mission' ? 1.2 : activeTab === 'vision' ? 4.5 : activeTab === 'need' ? 2.0 : 3.0,
                      ease: "linear"
                    }}
                  />
                  <path d="M 180 60 L 180 260" stroke="#E5E5E5" strokeWidth="1" />
                  <path d="M 100 160 L 260 160" stroke="#E5E5E5" strokeWidth="1" />
                </svg>

                {/* Left Origin Node: Depositor Gateway */}
                <div className="absolute left-6 h-18 w-24 rounded-sm bg-white border border-[#E5E5E5] flex flex-col items-center justify-center p-2 shadow-xs group cursor-pointer hover:border-[#7C3AED] transition-all">
                  <span className="font-mono font-bold text-[10px] text-[#111111] uppercase tracking-wider">DEPOSITS</span>
                  <span className="font-mono text-[9px] text-[#666666] mt-1 bg-[#F3F1EE] px-1 rounded">GATE 1.0</span>
                  {/* Pulse */}
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 ring-4 ring-green-100 animate-pulse rounded-full"></div>
                </div>

                {/* Central Rebalancing Safe Engine */}
                <motion.div 
                  className="absolute top-[calc(50%-45px)] left-[calc(50%-45px)] h-22 w-22 rounded-full bg-white border-2 shadow-sm flex flex-col items-center justify-center p-3 text-center z-10 group"
                  style={{ borderColor: currentTheme.accent }}
                  animate={
                    activeTab === 'overview' ? { rotate: 360, scale: 1 } :
                    activeTab === 'mission' ? { rotate: 720, scale: 1.08 } :
                    activeTab === 'vision' ? { rotate: 180, scale: [0.95, 1.05, 0.95] } :
                    { x: [-1.5, 1.5, -1.5, 1.5, 0], y: [-1, 1, -1, 1, 0], scale: 0.98 }
                  }
                  transition={
                    activeTab === 'overview' ? { repeat: Infinity, duration: 12, ease: "linear" } :
                    activeTab === 'mission' ? { repeat: Infinity, duration: 3.5, ease: "linear" } :
                    activeTab === 'vision' ? { 
                      rotate: { repeat: Infinity, duration: 24, ease: "linear" },
                      scale: { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
                    } :
                    { repeat: Infinity, duration: 0.4, ease: "easeInOut" }
                  }
                >
                  <Cpu className="w-5 h-5 mb-1 transition-colors duration-300" style={{ color: currentTheme.accent }} />
                  <span className="font-mono text-[8px] font-bold text-[#111111] tracking-tighter">REBALANCER</span>
                </motion.div>

                {/* Top Target Vault: Lending Strategy */}
                <div className="absolute top-6 left-[calc(50%-55px)] h-14 w-28 rounded-sm bg-white border border-[#E5E5E5] flex flex-col items-center justify-center p-2 shadow-xs">
                  <span className="font-mono text-[9px] text-[#666666] uppercase">LENDING Strategy</span>
                  <span className="font-mono text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-purple-600">USDC POOLS</span>
                </div>

                {/* Bottom Target Vault: Money Market Pools */}
                <div className="absolute bottom-6 left-[calc(50%-55px)] h-14 w-28 rounded-sm bg-white border border-[#E5E5E5] flex flex-col items-center justify-center p-2 shadow-xs">
                  <span className="font-mono text-[9px] text-[#666666] uppercase">AMM LIQUIDITY</span>
                  <span className="font-mono text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-pink-600">ctUSDC EXP</span>
                </div>

                {/* Right Outlet Target: Yield Multiplier Receipt */}
                <div className="absolute right-6 h-18 w-24 rounded-sm bg-white border border-[#E5E5E5] flex flex-col items-center justify-center p-2 shadow-xs group cursor-pointer hover:border-[#7C3AED] transition-all">
                  <span className="font-mono font-bold text-[10px] text-[#111111] uppercase tracking-wider">RECEIPT</span>
                  <span className="font-mono text-[9px] font-semibold mt-1 bg-opacity-10 px-1 rounded-sm transition-colors duration-300" style={{ color: currentTheme.accent, backgroundColor: `${currentTheme.accent}1F` }}>ctUSDC</span>
                </div>

                {/* Flow particles animated with step-based configurations */}
                <motion.div 
                  key={`p1-${activeTab}`}
                  className="absolute w-2.5 h-2.5 rounded-full shadow-xs z-20"
                  style={{ backgroundColor: currentTheme.accent }}
                  animate={particle1Animate[activeTab]}
                  transition={{
                    duration: activeTab === 'mission' ? 1.3 : activeTab === 'vision' ? 5.0 : activeTab === 'need' ? 2.0 : 3.0,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0
                  }}
                />
                <motion.div 
                  key={`p2-${activeTab}`}
                  className="absolute w-2.5 h-2.5 rounded-full shadow-xs z-20"
                  style={{ backgroundColor: currentTheme.accent, opacity: 0.75 }}
                  animate={particle2Animate[activeTab]}
                  transition={{
                    duration: activeTab === 'mission' ? 1.3 : activeTab === 'vision' ? 5.0 : activeTab === 'need' ? 2.3 : 3.0,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: activeTab === 'mission' ? 0.65 : activeTab === 'vision' ? 2.5 : activeTab === 'need' ? 1.15 : 1.5
                  }}
                />

              </div>

              {/* Explanation Caption */}
              <div className="w-full text-left mt-2 border-t border-[#E5E5E5] pt-4">
                <span className="font-mono text-[10px] text-[#666666] uppercase font-bold tracking-widest">
                  FIG 2.0 // ABSTRACT VAULT ROUTING
                </span>
                <p className="font-sans text-xs text-[#666666] mt-1 leading-relaxed">
                  Shows raw assets (e.g., USDC) passing through the autonomous central vault engine, dividing balances algorithmically into active optimization routes, and generating corresponding appreciating receipt shares (ctUSDC).
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
