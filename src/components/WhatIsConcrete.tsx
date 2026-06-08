import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Eye, ShieldAlert, Cpu, Layers } from 'lucide-react';

export default function WhatIsConcrete() {
  const [activeTab, setActiveTab] = useState<'overview' | 'mission' | 'vision' | 'need'>('overview');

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
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#F3F1EE] border-y border-[#E5E5E5] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 01 // OVERVIEW
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            What is Concrete Protocol?
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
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
                    <TabIcon className={`w-4 h-4 ${isActive ? 'text-[#7C3AED]' : 'text-[#666666]'}`} />
                    {content[key].title}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7C3AED]"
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
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col text-left"
                >
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] mb-2">
                    {content[activeTab].title}
                  </h3>
                  <p className="font-sans text-sm font-semibold text-[#7C3AED] mb-6">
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
                <Layers className="w-3.5 h-3.5 text-[#7C3AED]" />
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
                    d="M 40 160 Q 110 240, 180 160 T 320 160" 
                    fill="none" 
                    className="text-[#7C3AED]"
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    opacity="0.35"
                    strokeDasharray="5 5"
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
                <div className="absolute top-[calc(50%-45px)] left-[calc(50%-45px)] h-22 w-22 rounded-full bg-white border-2 border-[#7C3AED] shadow-sm flex flex-col items-center justify-center p-3 text-center z-10 group hover:rotate-90 transition-transform duration-500">
                  <Cpu className="w-5 h-5 text-[#7C3AED] animate-spin-slow mb-1" />
                  <span className="font-mono text-[8px] font-bold text-[#111111] tracking-tighter">REBALANCER</span>
                </div>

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
                  <span className="font-mono text-[9px] text-[#7C3AED] font-semibold mt-1 bg-[#7C3AED]/10 px-1 rounded-sm">ctUSDC</span>
                </div>

                {/* Flow particles animated */}
                <motion.div 
                  className="absolute w-2 h-2 rounded-full bg-[#7C3AED] shadow-xs z-20"
                  animate={{
                    x: [30, 95, 95, 230],
                    y: [160, 160, 65, 160],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div 
                  className="absolute w-2 h-2 rounded-full bg-[#7C3AED] shadow-xs z-20"
                  animate={{
                    x: [30, 95, 95, 230],
                    y: [160, 160, 255, 160],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    delay: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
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
