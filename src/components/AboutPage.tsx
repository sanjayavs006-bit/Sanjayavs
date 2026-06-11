import { motion } from 'motion/react';
import { Target, Eye, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111]"
    >
      {/* Editorial Banner */}
      <section className="relative py-20 sm:py-28 bg-[#111111] text-white overflow-hidden">
        {/* Abstract vector overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#7C3AED_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-[#7C3AED] rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -top-48 -right-48 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-25"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl text-left space-y-4">
            <span className="font-mono text-[10px] tracking-widest text-[#7C3AED] uppercase font-black">
              ARCHIVE 01 // PROTOCOL STORY
            </span>
            <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[1.05]">
              Systemic Simplicity.<br />Capital Guarded.
            </h1>
            <p className="font-sans text-lg text-[#999999] max-w-xl font-normal leading-relaxed pt-2">
              Concrete is the world's most resilient capital routing transport layer, uniting automated high-efficiency yield with compliance safeguarding buffers.
            </p>
          </div>
        </div>
      </section>

      {/* Intro & Institutional Imagery Side-by-Side */}
      <section className="py-16 sm:py-24 border-b border-[#E5E5E5] px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          <div className="lg:col-span-6 text-left space-y-6">
            <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-bold">
              01 // INTRODUCTION
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] uppercase">
              Addressing the DeFi Liquidation Paradox
            </h2>
            <p className="font-sans text-sm text-[#666666] leading-relaxed">
              Decentralized finance has opened unprecedented yield mechanisms, but it rests on a volatile paradox: users must choose between constant manual vigilance or the ever-present threat of liquidation. Capital is liquid, yet structurally detached from compliance boundaries.
            </p>
            <p className="font-sans text-sm text-[#666666] leading-relaxed">
              Concrete Protocol was engineered from first principles to resolve this manual friction. By establishing an automated, programmatic broker layer, Concrete absorbs complex cross-protocol execution on behalf of depositors, aligning risk structures under formal custodian environments.
            </p>
            
            <div className="border-l-2 border-[#7C3AED] pl-4 py-1 italic font-sans text-xs text-[#111111] bg-[#F3F1EE] p-3 rounded-sm">
              "True financial automation does not just rebalance yield; it guards the principal collateral 24/7 matching institutional metrics."
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E5E5E5] p-2 bg-white rounded-sm shadow-sm relative overflow-hidden group">
              <div className="h-[360px] rounded-sm overflow-hidden bg-[#F3F1EE] relative">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                  alt="High-end skyscraper representing secure institutional grade architecture on Concrete" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-left">
                  <span className="font-mono text-[8px] text-[#FFFFFF]/70 tracking-widest uppercase">CAPITAL ARCHIVE SITE // SEOUL FLT</span>
                  <p className="font-sans text-xs font-bold text-white uppercase mt-0.5">Global Financial Infrastructure Integration</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Vision & Mission Bento Grid */}
      <section className="py-16 sm:py-24 bg-[#F3F1EE] border-b border-[#E5E5E5] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Vision Card */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-8 text-left space-y-4 hover:border-[#111111] transition-all relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-sm bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED]">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-[#111111]">Our Vision</h3>
                <p className="font-sans text-xs leading-relaxed text-[#666666]">
                  To serve as the permanent, invisible financial engine that handles decentralized capital optimization. Concrete envisions a financial system where modern custodian hardware and decentralized smart contracts collaborate seamlessly under perfect cryptographic guarantees.
                </p>
              </div>
              <div className="border-t border-[#E5E5E5] pt-4 mt-6">
                <span className="font-mono text-[9px] text-[#999999] tracking-wider uppercase">CORE VALUE // SYNERGETIC TRUST</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-8 text-left space-y-4 hover:border-[#111111] transition-all relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-sm bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED]">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-[#111111]">Our Mission</h3>
                <p className="font-sans text-xs leading-relaxed text-[#666666]">
                  To convert friction-heavy, multi-step staking, lending, and borrowing processes into a clean, unified, zero-error interaction. We build reliable automation and liquidation safety buffers so users can secure returns without incurring high-frequency monitoring costs or risk.
                </p>
              </div>
              <div className="border-t border-[#E5E5E5] pt-4 mt-6">
                <span className="font-mono text-[9px] text-[#999999] tracking-wider uppercase">CORE OBJECTIVE // FRICTION DESTRUCTION</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Problems Concrete Solves & Why It Matters */}
      <section className="py-16 sm:py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-bold">
              02 // CRACKING THE SYSTEM
            </span>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#111111] uppercase leading-tight">
              Problems Concrete Solves
            </h2>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              DeFi has unlocked billions, but left the actual execution layer unaddressed. Here is how Concrete bridges the gap between raw web3 capabilities and compliance-ready asset management.
            </p>

            <div className="relative w-full h-[240px] rounded-sm overflow-hidden border border-[#E5E5E5] bg-white group mt-6">
              <img 
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80" 
                alt="Institutional boardroom presenting risk metrics and financial intelligence"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 p-4 flex flex-col justify-between">
                <span className="font-mono text-[8px] text-[#7C3AED] tracking-widest font-black uppercase">TACTICAL ANALYSIS INDEX</span>
                <div>
                  <h4 className="font-sans text-xs font-bold text-white uppercase tracking-wider">Zero Key Exposure</h4>
                  <p className="font-sans text-[10px] text-[#999999] mt-0.5">How safe transaction hooks maintain custody integrity.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            
            {/* Problem 1 */}
            <div className="p-6 bg-white border border-[#E5E5E5] rounded-sm group hover:border-[#111111] transition-all text-left">
              <div className="flex gap-4">
                <div className="font-mono text-sm font-bold text-[#7C3AED] mt-1">01</div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">Manual Position Fatigue</h3>
                  <p className="font-sans text-xs text-[#666666] leading-relaxed">
                    Farming or optimizing yield currently demands active tracking across dozens of dynamic pools. As interest rates oscillate, gas fees for manual withdrawals and compound injections severely diminish net capital appreciation.
                  </p>
                  <p className="font-sans text-xs text-[#7C3AED] font-semibold">
                    Concrete Solution: Dynamic 24/7 automated pooling that automatically shifts assets internally into top-performing risk-vetted vaults.
                  </p>
                </div>
              </div>
            </div>

            {/* Problem 2 */}
            <div className="p-6 bg-white border border-[#E5E5E5] rounded-sm group hover:border-[#111111] transition-all text-left">
              <div className="flex gap-4">
                <div className="font-mono text-sm font-bold text-[#7C3AED] mt-1">02</div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">Sudden Liquidation Traps</h3>
                  <p className="font-sans text-xs text-[#666666] leading-relaxed">
                    Borrowers frequently face unalerted liquidations because standard protocols cannot adapt collateral limits to sudden overnight drops. High penalties strip off collateral, destroying principal balances in a single hour.
                  </p>
                  <p className="font-sans text-xs text-[#7C3AED] font-semibold">
                    Concrete Solution: Algorithmic margins that pipe active yield back to collateral pots, systematically shielding position limits.
                  </p>
                </div>
              </div>
            </div>

            {/* Problem 3 */}
            <div className="p-6 bg-white border border-[#E5E5E5] rounded-sm group hover:border-[#111111] transition-all text-left">
              <div className="flex gap-4">
                <div className="font-mono text-sm font-bold text-[#7C3AED] mt-1">03</div>
                <div className="space-y-2">
                  <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">Custodian Access Boundaries</h3>
                  <p className="font-sans text-xs text-[#666666] leading-relaxed">
                    Strict corporate treasury guidelines prevent physical custodians from exposing single-sig private keys online to yield-farming web applications, isolating billions of offline assets from compound growth.
                  </p>
                  <p className="font-sans text-xs text-[#7C3AED] font-semibold">
                    Concrete Solution: API-driven Custody Connect frameworks that execute HSM-vetted direct deposits, avoiding any browser key exposure.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Future of DeFi / Why It Matters */}
      <section className="py-16 sm:py-24 bg-[#111111] text-white px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="font-mono text-[10px] tracking-widest text-[#7C3AED] uppercase font-black">
            CHAPTER 01 // CLOSING THOUGHT
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tighter uppercase max-w-3xl mx-auto leading-tight">
            The Future of On-Chain Asset Allocation
          </h2>
          <p className="font-sans text-xs text-[#999999] max-w-xl mx-auto leading-relaxed">
            As global capital flows continue migrating to transparent public blocks, the success of protocols will be judged by their simplicity and defensive stability, not complicated speculative yield farms. Concrete paves a clean path for the future of finance.
          </p>
          <div className="h-[1px] w-12 bg-[#7C3AED] mx-auto mt-6"></div>
        </div>
      </section>
    </motion.div>
  );
}
