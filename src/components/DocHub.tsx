import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Search, Compass, Shield, Users, KeyRound, ArrowRight, HelpCircle, FileText, Check, Copy } from 'lucide-react';
import { DOC_TOPICS } from '../data/content';
import { DocTopic } from '../types';

interface DocHubProps {
  searchQuery: string;
}

export default function DocHub({ searchQuery }: DocHubProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('welcome');
  const [copiedState, setCopiedState] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Filter topics based on search query
  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return DOC_TOPICS;
    const query = searchQuery.toLowerCase();
    return DOC_TOPICS.filter(
      topic => 
        topic.title.toLowerCase().includes(query) || 
        topic.category.toLowerCase().includes(query) || 
        topic.content.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Effect to select first matched topic automatically when search query filters topics
  useEffect(() => {
    if (searchQuery.trim().length > 0 && filteredTopics.length > 0) {
      const isStillPossible = filteredTopics.some(t => t.id === selectedTopicId);
      if (!isStillPossible) {
        setSelectedTopicId(filteredTopics[0].id);
      }
    }
  }, [searchQuery, filteredTopics, selectedTopicId]);

  // Find active topic
  const activeTopic = useMemo(() => {
    const topic = DOC_TOPICS.find(t => t.id === selectedTopicId);
    if (topic) return topic;
    return DOC_TOPICS[0];
  }, [selectedTopicId]);

  // Handle Copy Content to clipboard
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  // Group topics by category
  const categories = useMemo(() => {
    const map: Record<string, DocTopic[]> = {};
    DOC_TOPICS.forEach(topic => {
      if (!map[topic.category]) {
        map[topic.category] = [];
      }
      map[topic.category].push(topic);
    });
    return map;
  }, []);

  return (
    <section id="guides" className="py-14 sm:py-20 lg:py-28 bg-[#F8F7F5] border-t border-[#E5E5E5] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 05 // DOCUMENTATION HUB
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-[#111111] mt-3">
            Knowledge & Developer Hub
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Outer Notion-Like Workspace Panel */}
        <div className="rounded-sm border border-[#E5E5E5] bg-white overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:min-h-[680px]">
          
          {/* 1. Sidebar Panel (Notion/Stripe standard) */}
          <div className="lg:col-span-4 border-r border-[#E5E5E5] bg-[#F8F7F5]/60 flex flex-col justify-between p-5 sm:p-6">
            <div className="space-y-4 sm:space-y-6">
              
              {/* Sidebar Header */}
              <div className="flex items-center gap-2 border-b border-[#E5E5E5] pb-4">
                <BookOpen className="w-4 h-4 text-[#7C3AED]" />
                <span className="font-sans text-xs font-black text-[#111111] uppercase tracking-wider">
                  Documentation Wiki
                </span>
                <span className="font-mono text-[9px] text-[#666666] bg-[#E5E5E5]/60 px-1.5 py-0.5 rounded-sm ml-auto hidden sm:inline-block">
                  V1.2
                </span>
                
                {/* Mobile Browse Button Toggle */}
                <button
                  onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                  className="lg:hidden ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] text-white text-[10px] font-mono font-bold rounded-sm hover:bg-[#7C3AED] transition-colors"
                >
                  <span>{mobileSidebarOpen ? 'CLOSE MENU ▲' : 'BROWSE ALL GUIDES ▼'}</span>
                </button>
              </div>

              {/* Mobile Active Topic Title Quick preview when closed */}
              {!mobileSidebarOpen && (
                <div className="lg:hidden bg-white p-3.5 border border-[#E5E5E5] rounded-sm text-left">
                  <span className="font-mono text-[8px] text-[#666666] tracking-wider uppercase block mb-1">CONCURRENTLY READING:</span>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#111111]">
                    <FileText className="w-3.5 h-3.5 text-[#7C3AED]" />
                    <span>{activeTopic.title}</span>
                  </div>
                </div>
              )}

              {/* Sidebar filter feedback */}
              {searchQuery && (
                <div className="bg-[#7C3AED]/10 text-[#7C3AED] rounded-sm p-2.5 text-[10px] font-mono leading-tight flex items-center justify-between">
                  <span>Filtered for: "{searchQuery}"</span>
                  <span className="font-bold">({filteredTopics.length} MATCHES)</span>
                </div>
              )}

              {/* Sidebar Categories List */}
              <div 
                className={`${
                  mobileSidebarOpen ? 'block animate-fadeIn' : 'hidden lg:block'
                } space-y-6 overflow-y-auto max-h-[400px] lg:max-h-[500px] pr-1`} 
                id="sidebar-topics"
              >
                {(Object.entries(categories) as [string, DocTopic[]][]).map(([categoryName, topics]) => {
                  
                  // Filter topics inside category matches
                  const matchedTopics = topics.filter(t => filteredTopics.some(ft => ft.id === t.id));
                  if (matchedTopics.length === 0) return null;

                  return (
                    <div key={categoryName} className="space-y-2">
                       <span className="font-sans text-[10px] font-black text-[#666666] uppercase tracking-widest block px-2.5">
                        {categoryName}
                      </span>
                      <div className="flex flex-col gap-1">
                        {matchedTopics.map((topic) => {
                          const isActive = selectedTopicId === topic.id;
                          return (
                            <button
                              key={topic.id}
                              onClick={() => {
                                setSelectedTopicId(topic.id);
                                setMobileSidebarOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-sm font-sans text-xs font-semibold transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                                isActive 
                                  ? 'bg-white text-[#111111] shadow-xs border-l-2 border-[#7C3AED]' 
                                  : 'text-[#666666] hover:text-[#111111] hover:bg-white/40'
                              }`}
                            >
                              <FileText className={`w-3.5 h-3.5 ${isActive ? 'text-[#7C3AED]' : 'text-[#666666]'}`} />
                              <span>{topic.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contribution Quick tip */}
            <div className={`${mobileSidebarOpen ? 'block animate-fadeIn' : 'hidden lg:block'} border-t border-[#E5E5E5] pt-4 mt-6 text-left`}>
              <span className="font-mono text-[9px] text-[#999999] tracking-wider font-bold">WANT TO PARTICIPATE?</span>
              <p className="font-sans text-[11px] text-[#666666] mt-1 leading-normal">
                Earning contributions are open. Read Section 6 to draft weekly articles and claim your community rewards.
              </p>
            </div>
          </div>

          {/* 2. Main Documentation Viewer (Apple / Stripe standard layout) */}
          <div className="lg:col-span-8 p-5 sm:p-10 md:p-14 text-left flex flex-col justify-between bg-white overflow-y-auto max-h-[750px]">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeTopic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Meta details */}
                <div className="flex items-center gap-2 border-b border-[#E5E5E5]/50 pb-4 justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-[#666666] uppercase bg-[#F3F1EE] px-2 py-1 rounded-sm">
                      Category // {activeTopic.category}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(activeTopic.content)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#E5E5E5] text-[#666666] hover:text-[#111111] hover:bg-[#F3F1EE] font-mono text-[10px] transition-all cursor-pointer"
                  >
                    {copiedState ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied Link!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Guide Text
                      </>
                    )}
                  </button>
                </div>

                {/* Topic Article Title */}
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#111111]">
                  {activeTopic.title}
                </h1>

                {/* Simulated Markdown Render with Clean Proportions */}
                <div className="prose prose-stone max-w-none text-sm md:text-base text-[#111111]/85 space-y-6 leading-relaxed font-sans" id="markdown-article-body">
                  {activeTopic.content.split('\n\n').map((paragraph, index) => {
                    const trimmed = paragraph.trim();
                    
                    // Render Section Headings (represented as ###)
                    if (trimmed.startsWith('### ')) {
                      return (
                        <h3 key={index} className="font-display text-lg md:text-xl font-black tracking-tight text-[#111111] mt-8 mb-4 border-b pb-2">
                          {trimmed.slice(4)}
                        </h3>
                      );
                    }

                    // Render Sub-headings (represented as ####)
                    if (trimmed.startsWith('#### ')) {
                      return (
                        <h4 key={index} className="text-sm font-semibold uppercase tracking-wider text-[#7C3AED] mt-6 mb-2">
                          {trimmed.slice(5)}
                        </h4>
                      );
                    }

                    // Render bullet points represented as * or -
                    if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.includes('\n* ') || trimmed.includes('\n- ')) {
                      const items = trimmed.split('\n').map(item => item.replace(/^[*-\s]+/, '').trim());
                      return (
                        <ul key={index} className="space-y-2 mb-4 list-disc pl-5 text-sm md:text-base text-[#666666]">
                          {items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      );
                    }

                    // Render numbered point arrays represented as 1. 2. 3.
                    if (trimmed.match(/^\d+\.\s/)) {
                      const items = trimmed.split('\n').map(item => item.replace(/^\d+\.\s+/, '').trim());
                      return (
                        <ol key={index} className="space-y-3.5 pl-6 list-decimal text-sm font-sans tracking-wide text-[#666666]">
                          {items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ol>
                      );
                    }

                    return (
                      <p key={index} className="text-sm md:text-base leading-relaxed text-[#666666] font-normal" style={{ whiteSpace: 'pre-line' }}>
                        {trimmed}
                      </p>
                    );
                  })}
                </div>

              </motion.article>
            </AnimatePresence>

            {/* Doc Footer */}
            <div className="border-t border-[#E5E5E5] pt-6 mt-12 flex justify-between items-center bg-white">
              <span className="font-mono text-[9px] text-[#999999]">
                LAST REVISED SECURE COMMIT // 2026-06-07 // C-PROT
              </span>
              <span className="font-sans text-[10px] text-[#666666] flex items-center gap-1">
                Was this guide helpful? 
                <button className="text-[#7C3AED] hover:underline cursor-pointer">Yes</button> / 
                <button className="text-[#666666] hover:underline cursor-pointer">No</button>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
