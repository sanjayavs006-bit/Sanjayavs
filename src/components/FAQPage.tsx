import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, FileQuestion, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/content';

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Products', 'Institutional', 'Community & XP'];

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
    setExpandedFaqId(prev => prev === id ? null : id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="text-left space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black block">
            PAGE 09 // ANSWERS DATABASE
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase">
            Frequently Asked Queries
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Get instant solutions explaining automated vault strategies, ctAsset index multipliers, security safeguards, and manual XP claim systems.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Search Input and Categories */}
        <div className="space-y-6">
          <div className="relative flex items-center h-12 rounded-sm border border-[#E5E5E5] bg-white w-full pr-12 shadow-xs focus-within:border-[#7C3AED] transition-all">
            <Search className="w-5 h-5 ml-4 text-[#666666]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g. ctUSDC, rebalance, bags, custody)..."
              className="w-full h-full bg-transparent border-0 pl-3 text-sm font-sans focus:outline-none text-[#111111]"
              id="faq-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 font-mono text-[#666666] hover:text-[#111111] text-xs font-bold cursor-pointer"
              >
                CLEAR
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-4">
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
                    : 'bg-white border border-[#E5E5E5] text-[#666666] hover:text-[#111111]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;

                return (
                  <div
                    key={faq.id}
                    className="border border-[#E5E5E5] bg-white rounded-sm overflow-hidden shadow-xs"
                    id={`faq-item-${faq.id}`}
                  >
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
                      <ChevronDown className={`w-4 h-4 text-[#666666] shrink-0 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#7C3AED]' : ''
                      }`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t border-[#E5E5E5]/40"
                        >
                          <div className="p-6 bg-[#F8F7F5]/30 text-left font-sans text-xs sm:text-sm text-[#666666] leading-relaxed space-y-4">
                            <p>{faq.answer}</p>
                            <div className="flex justify-between items-center border-t border-[#E5E5E5]/40 pt-4 text-[9px] font-mono">
                              <span className="text-[#999999]">TAGS // {faq.category.toUpperCase()}</span>
                              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-sm">COMPLIANT VERIFIED</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center bg-white border border-[#E5E5E5] rounded-sm">
                <p className="font-sans text-sm text-[#666666]">
                  No matching queries found. Try broadening your keywords.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
