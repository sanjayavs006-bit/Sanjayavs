import { motion } from 'motion/react';
import { ShieldAlert, Users, MessageSquare, Heart } from 'lucide-react';

export default function CommunityRules() {
  const rules = [
    { title: "Technical Focus & Zero Speculation", desc: "Keep discussions centered on protocol mathematics, integration APIs, and blockchain layers. Do not discuss prices, tokens, trading, or future market listings." },
    { title: "No Spam or Auto-farming Bot Outputs", desc: "Automating responses or using script clients to spam chats for quick XP accrual is strictly forbidden and results in an immediate profile blacklist." },
    { title: "Mutual Support & Professional Composure", desc: "Speak politely, construct constructive criticism, and lift up beginners who explore our education hub. Harassment or toxic commentary is not tolerated." },
    { title: "Cite Creative Research", desc: "Do not copy or steal other contributors' articles, threads, or graphics. Always credit co-authors and source materials appropriately." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Title */}
        <div className="space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black block">
            GUIDE // STANDARDS MANUAL
          </span>
          <h1 className="font-sans text-4xl font-black tracking-tighter leading-none uppercase">
            Community Rules
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Our community is a premium peer space for collaboration. Follow these baseline guidelines to maintain professional standing and enjoy XP reward benefits.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Rules Grid */}
        <div className="space-y-6 bg-white border border-[#E5E5E5] p-6 sm:p-10 rounded-sm">
          {rules.map((rule, idx) => (
            <div key={idx} className={`space-y-2 ${idx > 0 ? 'border-t border-[#F3F1EE] pt-6' : ''}`}>
              <div className="flex gap-2.5 items-center">
                <span className="text-xs font-mono font-bold text-white bg-purple-600 h-5 w-5 rounded-sm flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <h4 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">{rule.title}</h4>
              </div>
              <p className="font-sans text-xs text-[#666666] leading-relaxed pl-7">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
