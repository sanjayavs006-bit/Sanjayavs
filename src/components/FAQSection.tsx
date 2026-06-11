import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { Search, ChevronDown, HelpCircle, FileQuestion, Sparkles } from 'lucide-react';
import { FAQS } from '../data/content';

export default function FAQSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // Categories list
  const categories = ['All', 'General', 'Products', 'Institutional', 'Community & XP'];

  // Filtered FAQs
  const filteredFaqs = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchCat = selectedCategory === 'All' || faq.category === selectedCategory;
      const matchSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const toggleFaq = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section id="faq" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FCFBFA] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16 mx-auto sm:text-center flex flex-col sm:items-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 09 // ANSWERS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Frequently Asked Queries
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Dynamic Search Controls */}
        <div className="space-y-6 mb-12">
          {/* Main search bar */}
          <div className="relative flex items-center h-12 rounded-sm border border-[#E5E5E5] bg-white w-full pr-12 shadow-xs focus-within:border-[#7C3AED] focus-within:ring-2 focus-within:ring-[#7C3AED]/5 transition-all">
            <Search className="w-5 h-5 ml-4 text-[#666666]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g. ctUSDC, rebalance, bags, custody)..."
              className="w-full h-full bg-transparent border-0 pl-3 text-sm font-sans focus:outline-none focus:ring-0 text-[#111111]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 font-mono text-[#666666] hover:text-[#111111] text-sm cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Categorized Filters Capsules */}
          <div className="flex flex-wrap gap-2 justify-start sm:justify-center border-b border-[#E5E5E5]/50 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setExpandedFaqId(null);
                }}
                className={`px-4 py-2 rounded-sm font-sans text-xs font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'bg-[#F3F1EE] text-[#666666] hover:text-[#111111] hover:bg-[#CCCCCC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Expandable FAQs Accordion list */}
        <div className="space-y-4" id="faq-accordions">
          <AnimatePresence initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;

                return (
                  <motion.div
                    key={faq.id}
                    layout="position"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border border-[#E5E5E5] bg-white rounded-sm overflow-hidden transition-all duration-300"
                  >
                    {/* Header Trigger */}
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer hover:bg-[#F8F7F5]/40 transition-colors"
                    >
                      <div className="flex gap-3.5 items-center">
                        <FileQuestion className={`w-5 h-5 shrink-0 ${isExpanded ? 'text-[#7C3AED]' : 'text-[#666666]'}`} />
                        <span className="font-sans text-sm sm:text-base font-bold text-[#111111] leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-[#666666] shrink-0 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#7C3AED]' : ''
                      }`} />
                    </button>

                    {/* Content Answer Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-[#E5E5E5]/40"
                        >
                          <div className="p-6 bg-[#F8F7F5]/50 text-left font-sans text-sm text-[#666666] leading-relaxed">
                            {faq.answer}
                            {/* Accent tag */}
                            <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E5]/40 pt-4 text-[10px] font-mono">
                              <span className="text-[#999999]">CATEGORY // {faq.category.toUpperCase()}</span>
                              <span className="text-[#666666] px-1 bg-white border border-[#E5E5E5] rounded-sm">APPROVED COMS // VERIFIED</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                );
              })
            ) : (
              <div className="p-12 text-center border-2 border-dashed border-[#E5E5E5] rounded-sm">
                <p className="font-sans text-sm text-[#666666]">
                  No matches discovered for "{searchQuery}". Double-check spelling or tap "All" to restore defaults.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
