import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, ShieldCheck, Zap, KeyRound, DollarSign, Calculator, Coins, BookOpen, AlertCircle, HelpCircle } from 'lucide-react';

interface ProductPageProps {
  activeSubpage?: 'earn' | 'borrow' | 'custody' | 'ctassets';
  onNavigateSubpage?: (sub: 'earn' | 'borrow' | 'custody' | 'ctassets') => void;
}

export default function ProductsPage({ activeSubpage = 'earn', onNavigateSubpage }: ProductPageProps) {
  const currentSub = activeSubpage;

  const setSubpage = (sub: 'earn' | 'borrow' | 'custody' | 'ctassets') => {
    if (onNavigateSubpage) {
      onNavigateSubpage(sub);
    }
  };

  const productData = {
    earn: {
      name: "Concrete Earn",
      tagline: "Dynamic, Risk-Mitigated Yield Harvesting",
      longDesc: "Concrete Earn is the core yield generation technology of the network. It operates as an offline-on-chain bridge, pooling capital to capture peer-vetted returns across dynamic lending platforms and liquidity nodes automatically, saving you from manual rate calculations and sky-high transaction fees.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Dynamic Yield Allocation: Algorithms continuously scan DeFi rates, instantly relocating capital to optimal pools.",
        "Aggregated Gas Optimization: Rebalancing transaction fees are shared across the combined pool, reducing expenses to zero.",
        "Strict Risk Parameters: Each underlying strategy must conform to security audits, eliminating exposure to unvetted pools.",
        "Value Compounding: Accrued interest is compiled directly into the vault asset multiplier."
      ],
      howItWorks: [
        { step: "01 // DEPOSIT", title: "Asset Submission", desc: "Submit raw digital assets (USDC, USDT, or ETH) into the secure smart contract vault gateway." },
        { step: "02 // ALLOCATE", title: "Automated Strategy Analysis", desc: "Concrete's algorithm calculates instant liquidity yields, moving funds into top-tier money networks under strict guard rails." },
        { step: "03 // ACCRUE", title: "Linear Compounding", desc: "Your capital gets interest-bearing tokens. Yield scales up your receipt value daily with zero extra claim motions." }
      ],
      useCases: [
        { title: "Long-term treasury protection", text: "Wealth managers deposit stable capital to accrue compounding interest without risking protocol hacks or manual rate shifts." },
        { title: "Retail yield simplification", text: "Solo users gain institution-grade yield optimization without spending hours tracking and transferring money across multiple browsers." }
      ],
      faq: [
        { q: "Is Concrete Earn safe from exploits?", a: "We run only on secure, heavily-audited top-tier layers such as Aave and Compound, protected by multi-signature systems and liquidation fallback shields." },
        { q: "Are there entry or exit fees?", a: "We do not charge deposit or withdrawal fees. The protocol operates via a small performance-based management slice reserved purely from generated yields." }
      ]
    },
    borrow: {
      name: "Concrete Borrow",
      tagline: "Collateral Protection & Multi-Faceted Margin Safety",
      longDesc: "Concrete Borrow introduces a professional-grade safety net to web3 leverage. Integrated smart trackers watch your collateral values in real-time, instantly routing yields to guard your borrow position before liquidation parameters strike.",
      image: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Autonomic Liquidation Buffers: Concrete shifts auxiliary cash automatically into protection margins to raise borrow safety.",
        "Back-Channel Discount Offsets: Yield obtained from raw collateral pots works to naturally lower borrow interest rates.",
        "Instant Credit Expansion: Immediate credit updates matched directly to rising on-chain asset indexes.",
        "Comprehensive Telemetry: Full visibility into liquidation risk meters on a completely informational screen."
      ],
      howItWorks: [
        { step: "01 // ESCROW", title: "Lock Asset Collateral", desc: "Deposit primary assets into the locked protection custody contracts with real-time audit logs." },
        { step: "02 // DISBURSE", title: "Disburse Liquid Capital", desc: "Draw stablecoins or primary tokens up to safe borrow limits, verified by instant on-chain multi-sig checks." },
        { step: "03 // SHIELD", title: "Activate Yield Shield", desc: "The borrow protection system monitors ratios 24/7, routing earned interest directly into collateral limits as rates fluctuate." }
      ],
      useCases: [
        { title: "Volatile Market Protection", text: "Borrowers drawing capital against ETH lock their loan, knowing overnight market drawdowns of 15% are buffered automatically by interest reserves." },
        { title: "Tax-efficient Capital Extraction", text: "Holders unlock liquid cash without initiating capital-gains tax events, keeping their primary assets safe inside a protected vault." }
      ],
      faq: [
        { q: "What collateral types are accepted?", a: "All major decentralized digital reserve coins, including ETH, WBTC, and major USD stables are fully compatible with Concrete Borrow contracts." },
        { q: "How fast do safety margins respond?", a: "Our dynamic contract listeners update within a single block, executing programmatic safety injections instantly." }
      ]
    },
    custody: {
      name: "Custody Connect",
      tagline: "Bridging Regulated Custody with Open Capital Markets",
      longDesc: "Historically, billions in institutional capital sat locked in offline, cold-storage custodian setups due to compliant key safety guidelines. Custody Connect builds secure, API-driven hooks allowing custodian Hardware Security Modules (HSMs) to deploy assets into vaults directly without browser keys or cold transport exposure.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Aesthetic Custodian Bridges: Seamless integration with enterprise platforms like Fireblocks, Anchorage, and more.",
        "Strict Key Isolation: Private signing keys remain entirely offline. No web-browser execution of raw transactions.",
        "Prism Audit Logs: Real-time cryptographic compliance logs feeding directly into standard corporate ledger systems.",
        "Unified Multi-Sig Verification: Mandatory multi-signature approval rules built at the baseline protocol level."
      ],
      howItWorks: [
        { step: "01 // INTEGRATE", title: "API and Contract Setup", desc: "Connect existing off-chain secure custodian hardware nodes to the decentralized client system." },
        { step: "02 // AUTHORIZE", title: "Cryptographic Consent", desc: "Corporate treasury signers execute programmatic permission tokens from within their physical HSM vaults." },
        { step: "03 // DEPLOY", title: "Isolated Direct Settlement", desc: "Capital relocates directly in the ledger layer, instantly accruing yield inside specified compliance bounds." }
      ],
      useCases: [
        { title: "Regulated Fund Allocation", text: "A traditional hedge fund deploys surplus stable balances to extract yields, keeping raw keys safe within their off-chain custodian." },
        { title: "Corporate Treasury Optimization", text: "Decentralized startups keep their capital safe with qualified custodians while optimizing reserve returns programmatically." }
      ],
      faq: [
        { q: "Is Custody Connect compliant with financial audits?", a: "Yes. Every single transaction provides cryptographic signing proof that maps directly to custodian hardware, generating perfect audit trials acceptable to financial standards." },
        { q: "Which enterprise platforms are supported?", a: "We support integrations with major qualified custodians and API-driven physical vault nodes." }
      ]
    },
    ctassets: {
      name: "ctAssets",
      tagline: "Liquid Proof-of-Deposit Receipt Tokens",
      longDesc: "When depositing tokens inside Concrete Earn, you receive ctTokens (e.g., ctUSDC). Rather than rewarding you with a flurry of volatile reward points that you must convert manually, ctAssets accumulate value directly by scaling up their redemption multiplexer index.",
      image: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?auto=format&fit=crop&w=800&q=80",
      benefits: [
        "Aesthetic Liquid Simplicity: Transact, transfer, or pool ctAssets on external supported networks without breaking yield.",
        "Zero Tax Event Drag: Value is retained inside the token exchange multiplier, bypassing daily tax-triggering payouts.",
        "Complete Redemptive Solvency: Every single ctAsset is backed 1-to-1 inside the liquidity vault, redeemable instantly.",
        "Standard Ledger Alignment: Seamless balance checks and accounting using standard software tools."
      ],
      howItWorks: [
        { step: "01 // DEPOSIT", title: "Submit Primary Coins", desc: "Submit standard assets. The smart contract mints corresponding ctAssets directly to your wallet." },
        { step: "02 // MULTIPLY", title: "Linear Value Accrual", desc: "The vault's earned interest compounds into the backup pool. Your ctAssets now trade for more underlying coins." },
        { step: "03 // REDEEM", title: "Extract Compound Rewards", desc: "Redeem ctAssets back into basic assets at the new higher index multiplier, extracting cumulative yield." }
      ],
      useCases: [
        { title: "Tax-Shielded Long-term Holding", text: "Long-term investors hold ctUSDC, knowing interest accumulates continuously inside the exchange rate with zero tax friction or regular claim steps." },
        { title: "Transferable On-Chain Shares", text: "Send interest-earning shares to partners instantly without requesting them to execute manual staking procedures." }
      ],
      faq: [
        { q: "Does the quantity of ctAssets in my wallet change?", a: "No. The quantity of ctTokens in your wallet is stable, but **each individual ctToken becomes redeemable for more underlying coins** as the index multiplier scales up." },
        { q: "How is the exact multiplier index checked?", a: "The multiplexer is verified on-chain every block, calculated directly from the combined interest earned inside Concrete vaults." }
      ]
    }
  };

  const product = productData[currentSub];

  return (
    <div className="bg-[#F8F7F5] min-h-screen text-[#111111] py-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Navigation Tabs for Products */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-3 mb-10">
          {(Object.keys(productData) as Array<keyof typeof productData>).map((key) => {
            const isActive = currentSub === key;
            const names = { earn: "Concrete Earn", borrow: "Concrete Borrow", custody: "Custody Connect", ctassets: "ctAssets" };
            return (
              <button
                key={key}
                onClick={() => setSubpage(key)}
                className={`px-5 py-3 rounded-t-sm font-sans text-xs font-bold tracking-tight uppercase transition-all duration-200 border-t border-x cursor-pointer ${
                  isActive 
                    ? 'bg-white border-[#E5E5E5] border-b-white text-[#7C3AED] shadow-xs' 
                    : 'bg-[#F3F1EE]/60 border-transparent text-[#666666] hover:text-[#111111] hover:bg-[#F3F1EE]'
                }`}
              >
                {names[key]}
              </button>
            );
          })}
        </div>

        {/* Dynamic Product Page Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSub}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-16"
          >
            {/* Hero Banner Section */}
            <div className="relative rounded-sm border border-[#E5E5E5] bg-[#111111] text-white overflow-hidden p-8 sm:p-14 text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#7C3AED_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="lg:col-span-7 space-y-4 relative z-10">
                <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black">
                  PRODUCT CATALOGUE // CORE PLATFORM
                </span>
                <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
                  {product.name}
                </h1>
                <p className="font-sans text-base text-purple-200 max-w-xl font-medium leading-relaxed">
                  {product.tagline}
                </p>
                <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
              </div>

              <div className="lg:col-span-5 h-[240px] sm:h-[280px] w-full rounded-sm overflow-hidden border border-[#7C3AED]/20 relative z-10 bg-black">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
            </div>

            {/* Product Overview & Benefits Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6">
              
              {/* Product Overview (Left Side) */}
              <div className="lg:col-span-6 text-left space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-black">01 // OVERVIEW</span>
                </div>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-tight text-[#111111]">
                  Aesthetic Capital Architecture
                </h2>
                <p className="font-sans text-sm text-[#666666] leading-relaxed">
                  {product.longDesc}
                </p>
                <div className="p-4 bg-white border border-[#E5E5E5] rounded-sm text-xs font-mono text-[#666666] leading-relaxed shadow-xs flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <span>
                    CONCRETE INVARIANT SECURITY RULES: All vault allocations are verified on-chain with continuous compliance checking, securing direct redemptive backing.
                  </span>
                </div>
              </div>

              {/* Benefits (Right Side) */}
              <div className="lg:col-span-6 text-left space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-black">02 // CORE BENEFITS</span>
                </div>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-tight text-[#111111]">
                  Engineered Advantages
                </h2>
                <div className="space-y-4">
                  {product.benefits.map((benefit, idx) => {
                    const [title, desc] = benefit.split(':');
                    return (
                      <div key={idx} className="p-4 bg-white border border-[#E5E5E5] rounded-sm flex gap-3 shadow-xs">
                        <div className="h-6 w-6 rounded-sm bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED] shrink-0 text-xs font-semibold">
                          ✓
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">{title}</h4>
                          <p className="font-sans text-xs text-[#666666] leading-normal">{desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* How It Works (Step-by-Step) */}
            <div className="bg-[#F3F1EE] border border-[#E5E5E5] rounded-sm p-8 sm:p-12 text-left space-y-8">
              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-bold">03 // FUNCTIONAL FLOW</span>
                <h2 className="font-sans text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">How It Works</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {product.howItWorks.map((step, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E5E5] rounded-sm p-6 space-y-4 relative overflow-hidden flex flex-col justify-between shadow-xs">
                    <div className="space-y-3">
                      <span className="font-mono text-[10px] tracking-widest text-[#7C3AED] font-bold">{step.step}</span>
                      <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">{step.title}</h3>
                      <p className="font-sans text-xs text-[#666666] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Use Cases & Specific FAQ Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left pt-6">
              
              {/* Real World Use Cases */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-black">04 // USE CASES</span>
                </div>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-tight text-[#111111]">
                  Real-world Application
                </h2>
                <div className="space-y-4">
                  {product.useCases.map((useCase, idx) => (
                    <div key={idx} className="p-5 bg-white border border-[#E5E5E5] rounded-sm space-y-2 shadow-xs">
                      <h4 className="font-sans text-xs font-bold text-[#7C3AED] tracking-wider uppercase">Scenario 0{idx + 1}</h4>
                      <h3 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">{useCase.title}</h3>
                      <p className="font-sans text-xs text-[#666666] leading-relaxed">{useCase.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Specific FAQ */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#7C3AED] font-black">05 // SOLUTIONS FAQ</span>
                </div>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-tight text-[#111111]">
                  Product Q&A
                </h2>
                <div className="space-y-4">
                  {product.faq.map((item, idx) => (
                    <div key={idx} className="p-5 bg-white border border-[#E5E5E5] rounded-sm space-y-2 shadow-xs">
                      <div className="flex gap-2.5 items-start">
                        <HelpCircle className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                        <h4 className="font-sans text-xs font-bold text-[#111111] uppercase tracking-tight">{item.q}</h4>
                      </div>
                      <p className="font-sans text-xs text-[#666666] pl-6 leading-relaxed bg-[#F8F7F5] p-3 rounded-sm mt-2">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
