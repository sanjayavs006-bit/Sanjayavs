import { motion } from 'motion/react';
import { HelpCircle, Shield, Award, Landmark, DollarSign, RefreshCw, ChevronRight } from 'lucide-react';

export default function BeginnerGuide() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Title Area */}
        <div className="max-w-3xl space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black">
            PAGE 7 // EDUCATION HUB
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
            Beginner's Guide
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Welcome to the entry point of decentralized capital markets. If you are new to smart contracts, collateral management, or vault yields, this guide breaks it down simply.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Step-by-step layout columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-4">
          
          {/* Main learning guide track (8 Cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Step 1: What is DeFi */}
            <div className="space-y-4 pb-8 border-b border-[#E5E5E5]">
              <div className="flex gap-4 items-center">
                <span className="font-mono text-xs font-black text-white bg-[#7C3AED] h-7 w-7 rounded-sm flex items-center justify-center">01</span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">What is DeFi?</h3>
              </div>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                Decentralized Finance (DeFi) is a financial system built directly on public computer ledgers (blockchains) with zero centralized intermediaries (like commercial banks or brokers). Instead of relying on a clerk to sign your loan or stake your deposits, DeFi uses **smart contracts**—automated, self-executing bundles of math code that run 24/7 on global networks.
              </p>
              <div className="p-4 bg-white border border-[#E5E5E5] rounded-sm text-xs font-mono text-[#666666] leading-relaxed">
                💡 ANALOGY: Traditional finance is like renting a physical safe deposit box inside a concrete bank building. DeFi is like setting up a digital vault code that executes transactions only when specific cryptographic signatures coordinate.
              </div>
            </div>

            {/* Step 2: Why Concrete Exists */}
            <div className="space-y-4 pb-8 border-b border-[#E5E5E5]">
              <div className="flex gap-4 items-center">
                <span className="font-mono text-xs font-black text-white bg-[#7C3AED] h-7 w-7 rounded-sm flex items-center justify-center">02</span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">Why Concrete Exists</h3>
              </div>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                DeFi offers amazing possibilities to generate yield, but it requires continuous manual intervention. Interest rates fluctuate rapidly, necessitating gas-heavy trades to rebalance assets. Furthermore, borrowing against your primary assets runs risk of sudden, painful overnight liquidations if markets dip while you are asleep.
              </p>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                Concrete Protocol exists to automate this exhausting maintenance work. In the background, Concrete's protocols secure your collateral, audit contract safety on your behalf, and move funds into top-tier yield pathways programmatically.
              </p>
            </div>

            {/* Step 3: How Vaults Work */}
            <div className="space-y-4 pb-8 border-b border-[#E5E5E5]">
              <div className="flex gap-4 items-center">
                <span className="font-mono text-xs font-black text-white bg-[#7C3AED] h-7 w-7 rounded-sm flex items-center justify-center">03</span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">How Vaults Work</h3>
              </div>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                When you deposit cash (e.g. USDC stablecoins) into a Concrete Vault, Concrete pools your capital with other depositors to scale transaction efficiency. The combined pool is then automatically allocated into secure lending strategies across verified platforms like Aave or Compound.
              </p>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                When interest rates change, Concrete executes a combined swap internally, diverting capital into the new best-performing pathway. By pooling, Concrete minimizes gas overhead costs to near zero, compounding your net yield.
              </p>
            </div>

            {/* Step 4: How ctAssets Work */}
            <div className="space-y-4 pb-8 border-b border-[#E5E5E5]">
              <div className="flex gap-4 items-center">
                <span className="font-mono text-xs font-black text-white bg-[#7C3AED] h-7 w-7 rounded-sm flex items-center justify-center">04</span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">How ctAssets Work</h3>
              </div>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                When you deposit stable assets, you receive an equivalent value of **ctAssets** (e.g., ctUSDC). Rather than paying you dynamic rewards as separate volatile coins (which trigger tax tracking operations), ctAssets use an **accumulating pool rate multiplier**.
              </p>
              <div className="p-5 bg-white border border-[#E5E5E5] rounded-sm text-left grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
                <div>
                  <span className="font-mono text-[9px] text-[#999999] uppercase font-bold">DAY 1</span>
                  <p className="font-bold text-[#111111] mt-0.5">1 ctUSDC = 1.00 USDC</p>
                  <p className="text-[10px] text-[#666666] mt-1">Starting exchange index ratio.</p>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-[#999999] uppercase font-bold">DAY 30 // APY IMPACT</span>
                  <p className="font-bold text-emerald-600 mt-0.5">1 ctUSDC = 1.08 USDC</p>
                  <p className="text-[10px] text-[#666666] mt-1">Vault compounds yield into ratio multiplier.</p>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-[#999999] uppercase font-bold">DAY 90 // REDEEM</span>
                  <p className="font-bold text-purple-600 mt-0.5">1 ctUSDC = 1.15 USDC</p>
                  <p className="text-[10px] text-[#666666] mt-1">Extract baseline asset + accumulated rewards.</p>
                </div>
              </div>
            </div>

            {/* Step 5: Understanding Yield */}
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <span className="font-mono text-xs font-black text-white bg-[#7C3AED] h-7 w-7 rounded-sm flex items-center justify-center">05</span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">Understanding Yield</h3>
              </div>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                Yield inside Concrete is purely extracted from organic borrow demands on secure baseline protocols. Traditional lending money markets pay out standard interest. When global institutions borrow stablecoins to fund active operations, they pay premium borrow rates. Concrete captures and concentrates these raw return metrics directly for our depositors.
              </p>
            </div>

          </div>

          {/* Quick Study Checklist (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Core Checklist */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#7C3AED]" />
                <h3 className="font-sans text-xs font-black text-[#111111] uppercase tracking-wider">Concept Check List</h3>
              </div>
              <p className="font-sans text-xs text-[#666666] leading-normal">
                Master these four foundational concepts to confidently navigate the protocol:
              </p>
              
              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0">✔</span>
                  <div>
                    <strong className="text-[#111111] uppercase text-[10px] tracking-tight block">Decentralized Smart Contract</strong>
                    <span className="text-[11px] text-[#666666]">Self-executing code operating transparently without a middle broker.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0">✔</span>
                  <div>
                    <strong className="text-[#111111] uppercase text-[10px] tracking-tight block">Yield Vault</strong>
                    <span className="text-[11px] text-[#666666]">Aggregated pool rebalancing assets into risk-screened lending pools.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0">✔</span>
                  <div>
                    <strong className="text-[#111111] uppercase text-[10px] tracking-tight block">ctAsset</strong>
                    <span className="text-[11px] text-[#666666]">A liquid receipt token tracking yield by scaling up its backing Index multiplier.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-500 font-bold shrink-0">✔</span>
                  <div>
                    <strong className="text-[#111111] uppercase text-[10px] tracking-tight block">Liquidation Preventer</strong>
                    <span className="text-[11px] text-[#666666]">Real-time automation feeding collateral balances to protect active loans.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps Card */}
            <div className="bg-white border-2 border-[#111111] rounded-sm p-6 sm:p-8 space-y-4 relative overflow-hidden group">
              <span className="font-mono text-[9px] text-[#7C3AED] font-bold block uppercase tracking-wide">WHAT'S NEXT?</span>
              <h3 className="font-sans text-base font-black text-[#111111] uppercase tracking-tight">Expand Your Ledger</h3>
              <p className="font-sans text-xs text-[#666666] leading-normal">
                If you have grasped these fundamentals, head over to our detailed documentation hub or read the step-by-step submission guidelines to draft weekly articles.
              </p>
            </div>

            {/* Premium Illustration placeholder (decorative museum piece) */}
            <div className="p-2 border border-[#E5E5E5] bg-white rounded-sm">
              <div className="h-44 bg-[#F3F1EE] rounded-sm flex items-center justify-center p-4 text-center">
                <span className="font-serif text-sm font-bold text-[#CCCCCC] uppercase tracking-widest italic block">
                  CUSTODY OF THE MONOLITH // STAGE-0
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
