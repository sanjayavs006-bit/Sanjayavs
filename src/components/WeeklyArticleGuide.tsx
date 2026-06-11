import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, FileText, CheckCircle, HelpCircle, ArrowRight, Share2, Award, Laptop, Mail, MessageSquare } from 'lucide-react';
import { ARTICLE_GUIDELINES } from '../data/content';

export default function WeeklyArticleGuide() {
  const [activeTab, setActiveTab] = useState<'process' | 'tweet' | 'blog'>('process');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="max-w-3xl space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black">
            PAGE 6 // CONTENT MANIFESTO
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
            Weekly Article Guide
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Unravel technical concepts, detail vault structures, and contribute to the collective knowledge pool. Every approved article earns high ecosystem recognition.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* What are Weekly Articles & Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-4">
          
          {/* Main Info (7 Column) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-8 space-y-4 shadow-xs">
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold uppercase tracking-wider block">01 // ESSENTIAL KNOWLEDGE</span>
            <h2 className="font-sans text-2xl font-black text-[#111111] uppercase tracking-tight">What Are Weekly Articles?</h2>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              Our newsletter program invites contributors to draft deep-dive summaries analyzing technical mechanics of Concrete Protocol. These include explaining rebalancing algorithms, the math behind ctAsset index value, liquidation protection, and custodial HSM integrations.
            </p>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              We highly value editorial caliber and crisp, simple analogies. The focus is to educate, demystify, and make decentralized complex vaults approachable.
            </p>

            <div className="p-4 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="font-sans text-xs font-bold text-[#111111] uppercase block">No Hype Policy</span>
                <p className="font-sans text-[11px] text-[#666666] leading-normal">Speculation on token prices, market trends, or financial claims is strictly blacklisted.</p>
              </div>
              <div className="space-y-1">
                <span className="font-sans text-xs font-bold text-[#111111] uppercase block">Verification First</span>
                <p className="font-sans text-[11px] text-[#666666] leading-normal">Our technical research teams verify every draft before publishing approval.</p>
              </div>
            </div>
          </div>

          {/* Benefits & Rewards (5 Column) */}
          <div className="lg:col-span-5 bg-white border-2 border-[#111111] rounded-sm p-6 sm:p-8 space-y-4">
            <span className="font-mono text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">CONTRIBUTOR BOUNTY</span>
            <h3 className="font-sans text-xl font-bold text-[#111111] uppercase tracking-tight">Ecosystem Benefits & Rewards</h3>
            
            <div className="space-y-3 pt-2 text-xs text-[#666666]">
              <div className="flex justify-between items-center border-b border-[#E5E5E5]/45 pb-2">
                <span>Standard approved article</span>
                <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">+400 Bags</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#E5E5E5]/45 pb-2">
                <span>Featured on official Twitter (X)</span>
                <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">+150 Bags</span>
              </div>
              <div className="flex justify-between items-center pb-1">
                <span>Elite Moai Selection bonus</span>
                <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">+500 Bags</span>
              </div>
            </div>

            <p className="font-sans text-[11px] text-[#666666] leading-normal bg-[#F8F7F5] p-3 rounded-sm border border-[#E5E5E5] mt-4">
              💡 REWARD VERIFICATION: Crediting of Bags is settled manually inside the Community Workspace after moderator stamp approvals.
            </p>
          </div>

        </div>

        {/* Publication Channels Step-by-Step interactive panels */}
        <div className="bg-[#F3F1EE] border border-[#E5E5E5] rounded-sm p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-[9px] text-[#7C3AED] font-bold uppercase tracking-wider block">02 // SUBMISSION CHANNELS</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">How & Where to Publish</h2>
            <p className="font-sans text-xs text-[#666666] max-w-xl">
              Switch tabs to explore step-by-step illustrations for publishing high-caliber drafts across target networks.
            </p>
          </div>

          {/* Sub Tab Buttons */}
          <div className="flex gap-2 border-b border-[#E5E5E5] pb-2">
            <button 
              onClick={() => setActiveTab('process')}
              className={`px-4 py-2 font-sans text-xs font-bold uppercase cursor-pointer rounded-t-sm transition-all ${
                activeTab === 'process' ? 'bg-white text-[#7C3AED] border border-[#E5E5E5] border-b-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              Submission Process
            </button>
            <button 
              onClick={() => setActiveTab('tweet')}
              className={`px-4 py-2 font-sans text-xs font-bold uppercase cursor-pointer rounded-t-sm transition-all ${
                activeTab === 'tweet' ? 'bg-white text-[#7C3AED] border border-[#E5E5E5] border-b-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              Publishing on X (Twitter)
            </button>
            <button 
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-2 font-sans text-xs font-bold uppercase cursor-pointer rounded-t-sm transition-all ${
                activeTab === 'blog' ? 'bg-white text-[#7C3AED] border border-[#E5E5E5] border-b-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              Publishing on Medium
            </button>
          </div>

          {/* Tab Display Area */}
          <div className="min-h-[280px]">
            <AnimatePresence mode="wait">
              
              {/* Process Tab */}
              {activeTab === 'process' && (
                <motion.div
                  key="process"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
                >
                  {ARTICLE_GUIDELINES.map((step) => (
                    <div key={step.step} className="bg-white border border-[#E5E5E5] rounded-sm p-6 space-y-4 flex flex-col justify-between shadow-xs">
                      <div className="space-y-2">
                        <span className="font-mono text-[10px] text-[#7C3AED] font-black uppercase">PHASE 0{step.step}</span>
                        <h4 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">{step.title}</h4>
                        <p className="font-sans text-xs text-[#666666] leading-relaxed">{step.description}</p>
                      </div>
                      
                      <div className="border-t border-[#E5E5E5]/50 pt-3 space-y-1">
                        {step.tips.slice(0, 2).map((tip, idx) => (
                          <div key={idx} className="flex gap-2 text-[10px] text-[#666666] font-sans">
                            <span className="text-[#7C3AED] font-bold">•</span>
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Twitter Tab */}
              {activeTab === 'tweet' && (
                <motion.div
                  key="tweet"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-6 space-y-4">
                    <h4 className="font-sans text-lg font-bold uppercase text-[#111111]">Thread Composition Rules</h4>
                    <p className="font-sans text-xs text-[#666666] leading-relaxed">
                      Writing a Twitter (X) thread is a great way to summarize protocol aspects cleanly. Threads should be composed of 5 to 8 consecutive tweets, utilizing bullet points and emojis constructively.
                    </p>
                    <ul className="space-y-2 text-xs font-sans text-[#666666]">
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">1.</span>
                        <span>Include a bold, attractive intro hook explaining ctUSDC multiplier math.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">2.</span>
                        <span>Tag official <strong className="text-[#111111]">@ConcreteProtocol</strong> explicitly inside the closing tweet.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">3.</span>
                        <span>Provide a neat, clean schematic illustration link or official reference.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Mock Twitter UI */}
                  <div className="lg:col-span-6">
                    <div className="p-6 bg-white border border-[#E5E5E5] rounded-sm text-left font-sans shadow-sm space-y-4 max-w-sm mx-auto">
                      <div className="flex gap-3 items-center">
                        <div className="h-9 w-9 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">
                          🗿
                        </div>
                        <div>
                          <h5 className="font-bold text-xs text-[#111111] leading-none uppercase">Concrete Contributor</h5>
                          <span className="text-[10px] text-[#666666]">@ct_expert // Stage 03 Navigator</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#111111] leading-relaxed">
                        1/ How does <strong className="text-[#7C3AED]">@ConcreteProtocol</strong> protect borrowing collateral from sudden overnight drawdowns? 🧵👇<br /><br />
                        Instead of manual monitoring, Concrete automatically routes active vault yields to collateral limits daily, shielding threshold bounds automatically. Let's look at ctAssets:
                      </p>
                      <div className="h-28 rounded-sm bg-[#F8F7F5] border border-[#E5E5E5] flex items-center justify-center text-[10px] text-[#999999] font-mono uppercase">
                        [ ILLUSTRATION: VAULT SHIELD ARCHITECTURE ]
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Medium Tab */}
              {activeTab === 'blog' && (
                <motion.div
                  key="blog"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-6 space-y-4">
                    <h4 className="font-sans text-lg font-bold uppercase text-[#111111]">Medium Editorial Standards</h4>
                    <p className="font-sans text-xs text-[#666666] leading-relaxed">
                      For long-form, academic-oriented deep dives, Medium is our platform of choice. We look for comprehensive case studies ranging between 1,000 to 1,500 words.
                    </p>
                    <ul className="space-y-2 text-xs font-sans text-[#666666]">
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">✓</span>
                        <span>Clear structural divisions with H2/H3 headers.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">✓</span>
                        <span>Exquisite formatting including code blocks or quote metrics where appropriate.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#7C3AED] font-bold">✓</span>
                        <span>Avoid clickbait headlines or generic marketing jargon entirely.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Mock medium UI */}
                  <div className="lg:col-span-6">
                    <div className="p-6 bg-white border border-[#E5E5E5] rounded-sm text-left shadow-sm max-w-sm mx-auto space-y-3">
                      <span className="text-[10px] font-mono text-[#999999] uppercase pr-2 border-r border-[#E5E5E5]">DRAFT EDITION</span>
                      <span className="text-[10px] font-mono text-amber-600 pl-2">PEER REVIEW PENDING</span>
                      
                      <h4 className="font-serif text-lg font-bold text-[#111111]">Deep-dive: Under the Hood of Vault Rebalancing Systems</h4>
                      <div className="h-[1px] bg-[#E5E5E5] w-full my-2"></div>
                      <p className="font-serif text-[11px] text-[#666666] leading-relaxed italic">
                        "Decentralized Finance (DeFi) optimization demands constant vigilance..."
                      </p>
                      <p className="font-sans text-[11px] text-[#666666] leading-normal">
                        This article deciphers exactly how Concrete Protocol automatically pools deposits together, executing smart reallocations into top-tier money markets to mitigate high gas costs...
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </motion.div>
  );
}
