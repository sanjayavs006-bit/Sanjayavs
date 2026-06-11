import { Cpu, ShieldAlert, KeyRound, Check } from 'lucide-react';
import { DEFI_PROBLEMS } from '../data/content';
import { motion } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';

export default function DefiProblems() {
  return (
    <section id="problems" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 02 // FRICTIONS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Problems Solved in DeFi
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Problem Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DEFI_PROBLEMS.map((prob, idx) => {
            // Helper component to bind Lucide Icon based on name
            const getIcon = (name: string) => {
              if (name === 'Cpu') return <Cpu className="w-5 h-5 text-[#7C3AED]" />;
              if (name === 'ShieldAlert') return <ShieldAlert className="w-5 h-5 text-red-500" />;
              return <KeyRound className="w-5 h-5 text-[#7C3AED]" />;
            };

            return (
              <motion.div
                key={prob.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="rounded-sm border border-[#E5E5E5] bg-white p-8 hover:border-[#111111] hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-10 h-10 rounded-sm bg-[#F3F1EE] flex items-center justify-center border border-[#E5E5E5]">
                      {getIcon(prob.iconName)}
                    </div>
                    <span className="font-mono text-xs text-[#999999] font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Core Problem explanation */}
                  <h3 className="font-sans text-xl font-bold text-[#111111] mb-4">
                    {prob.title}
                  </h3>
                  <p className="font-sans text-sm text-[#666666] leading-relaxed mb-8">
                    {prob.description}
                  </p>
                </div>

                {/* Concrete Resolution Hook */}
                <div className="mt-auto border-t border-[#E5E5E5]/40 pt-6 bg-[#F8F7F5]/60 p-4 rounded-sm border border-[#E5E5E5]/60">
                  <div className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="text-left">
                      <span className="font-sans text-[10px] font-bold tracking-wider text-[#111111] block uppercase mb-1">
                        CONCRETE SAFEGUARD
                      </span>
                      <p className="font-sans text-xs text-[#666666] leading-normal">
                        {prob.solution}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
