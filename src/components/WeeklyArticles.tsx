import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileEdit, Sparkles, AlertCircle, FileText, CheckCircle } from 'lucide-react';
import { ARTICLE_GUIDELINES } from '../data/content';

export default function WeeklyArticles() {
  // Mock Drafting state for learning
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState('earn');
  const [draftResult, setDraftResult] = useState<any | null>(null);

  const calculateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;

    // Run simple checks to generate simulated score
    const wordCount = draftTitle.trim().split(/\s+/).length;
    let qualityScore = 60;
    let suggestions = [];

    if (wordCount < 4) {
      qualityScore -= 20;
      suggestions.push('Title is a bit short. Add details outlining your conceptual topic.');
    } else {
      qualityScore += 15;
    }

    if (draftCategory === 'custody') {
      qualityScore += 10; // High institutional demand
    }

    // Double check search keywords
    const lowerTitle = draftTitle.toLowerCase();
    if (lowerTitle.includes('concrete') || lowerTitle.includes('vault') || lowerTitle.includes('ctasset') || lowerTitle.includes('yield')) {
      qualityScore += 15;
    } else {
      suggestions.push('Try to incorporate key keywords such as: Vaults, ctAssets, or Yield Rebalancing.');
    }

    setDraftResult({
      score: Math.min(100, Math.max(20, qualityScore)),
      payout: qualityScore >= 70 ? 400 : 0,
      suggestions: suggestions.length > 0 ? suggestions : ['This draft shows beautiful baseline focus structure! Ready for full-body peer review.']
    });
  };

  const handleReset = () => {
    setDraftTitle('');
    setDraftResult(null);
  };

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#F8F7F5] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 07 // CONTRIBUTIONS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Weekly Article Guidelines
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Outer Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: The Editorial 3-Step Pipeline Card Grid */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="font-sans text-sm text-[#666666] leading-relaxed max-w-2xl mb-8">
              Writing educational articles is the most rewarding way to actively support Concrete Protocol. For each high-quality peer-reviewed article published on approved topics, contributors are credited 400 Bags.
            </p>

            <div className="space-y-6">
              {ARTICLE_GUIDELINES.map((guide) => (
                <div key={guide.step} className="p-6 rounded-sm border border-[#E5E5E5] bg-white flex items-start gap-4 hover:border-[#111111] transition-all">
                  <div className="w-10 h-10 rounded-sm bg-[#F3F1EE] border border-[#E5E5E5] flex items-center justify-center font-mono font-bold text-sm text-[#7C3AED] shrink-0">
                    {guide.step}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-sans text-sm font-bold text-[#111111]">
                      {guide.title}
                    </h4>
                    <p className="font-sans text-xs text-[#666666] leading-relaxed">
                      {guide.description}
                    </p>

                    {/* Bullet Tips */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#E5E5E5]/40 mt-2">
                      {guide.tips.map((tip, idx) => (
                        <div key={idx} className="flex gap-1.5 text-[10px] text-[#666666] leading-normal font-sans">
                          <span className="text-[#7C3AED]">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Interactive Draft Compliance Checker */}
          <div className="lg:col-span-5 bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-10 shadow-sm">
            
            <div className="flex items-center gap-1.5 border-b border-[#E5E5E5] pb-4 mb-6 text-left">
              <FileEdit className="w-4 h-4 text-[#7C3AED]" />
              <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                Article Payout Estimator
              </span>
            </div>

            <div className="mb-6 w-full h-[120px] rounded-sm overflow-hidden border border-[#E5E5E5] relative">
              <img 
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80"
                alt="Premium drafting space representing high quality editorial contribution guidelines."
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-2.5 text-left">
                <span className="font-mono text-[8px] text-[#FAFAFA] tracking-widest uppercase">CHAPTER 07 // TECHNICAL WRITING CHALLENGE</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!draftResult ? (
                <motion.form
                  key="builder"
                  onSubmit={calculateEstimate}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 text-left"
                >
                  <p className="font-sans text-xs text-[#666666] leading-normal mb-4">
                    Draft a quick educational headline outline to evaluate thematic compliance and guess estimated rewards Bags!
                  </p>

                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-bold text-[#111111] uppercase block">
                      Target Article Title
                    </label>
                    <input
                      type="text"
                      required
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="e.g. Dynamic Rebalancing Inside Concrete Earn Vaults"
                      className="w-full bg-white border border-[#E5E5E5] p-3 text-xs font-sans rounded-sm focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-bold text-[#111111] uppercase block">
                      Subject Category Theme
                    </label>
                    <select
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E5] p-3 text-xs font-sans rounded-sm focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                    >
                      <option value="earn">Vault Yield Rebalancing (Concrete Earn)</option>
                      <option value="borrow">Capital Safeguard Margin (Concrete Borrow)</option>
                      <option value="ctassets">multiplier Receipt indexing (ctAssets)</option>
                      <option value="custody">qualified custodian hook APIs (Custody Connect)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#111111] hover:bg-[#7C3AED] text-white font-sans text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1 rounded-sm"
                    id="submit-draft-btn"
                  >
                    <span>Analyze Blueprint Compliance</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 text-left"
                >
                  <div className="bg-[#F8F7F5] rounded-sm border border-[#E5E5E5] p-4 text-center space-y-2">
                    <span className="font-mono text-[9px] text-[#666666] block uppercase font-bold">
                      QUALITY STAGE REPORT
                    </span>
                    <div className="flex justify-center items-baseline gap-1">
                      <span className="font-mono text-3xl font-black text-[#111111]">
                        {draftResult.score}%
                      </span>
                      <span className="font-mono text-xs text-[#666666]">fit index</span>
                    </div>

                    <div className="flex justify-between items-center bg-white border border-[#E5E5E5] px-3 py-2 rounded-sm text-xs">
                      <span className="font-bold text-[#111111]">ESTIMATED PRIZE:</span>
                      <span className="font-mono font-black text-emerald-600">
                        {draftResult.payout} Bags
                      </span>
                    </div>
                  </div>

                  {/* Feedback logic review cards */}
                  <div className="space-y-2 text-xs">
                    <span className="font-bold text-[#111111] block uppercase tracking-wider">
                      Editorial Review suggestions:
                    </span>
                    <div className="space-y-1.5 text-[#666666] leading-normal font-sans">
                      {draftResult.suggestions.map((sug: string, idx: number) => (
                        <div key={idx} className="flex gap-2 items-start">
                          <span className={draftResult.payout > 0 ? "text-emerald-500" : "text-amber-500"}>
                            {draftResult.payout > 0 ? "✓" : "•"}
                          </span>
                          <p>{sug}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleReset}
                      className="w-full py-2 bg-[#F3F1EE] border border-[#E5E5E5] hover:border-[#111111] text-[#111111] font-sans text-xs font-bold rounded-sm cursor-pointer text-center"
                    >
                      Draft New Title
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
