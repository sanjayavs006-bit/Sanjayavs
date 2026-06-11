import { ARTICLE_GUIDELINES } from '../data/content';
import ConcreteWatermark from './ConcreteWatermark';

const GUIDE_IMAGES: Record<number, { src: string; alt: string }> = {
  1: {
    src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    alt: 'Clean workspace drafting initial conceptual layouts.'
  },
  2: {
    src: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80',
    alt: 'Refined typing keyboard layout representing editorial precision.'
  },
  3: {
    src: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80',
    alt: 'Collaborative knowledge network symbolizing group peer approval.'
  }
};

export default function WeeklyArticles() {
  return (
    <section id="weekly-articles" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FCFBFA] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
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

        {/* Main Content Layout - Sleek Centered Typography Column */}
        <div className="max-w-4xl text-left space-y-8">
          <p className="font-sans text-sm text-[#666666] leading-relaxed max-w-2xl mb-6">
            Writing educational articles is the most rewarding way to actively support Concrete Protocol. For each high-quality peer-reviewed article published on approved topics, contributors are credited 400 Bags.
          </p>

          <div className="space-y-8">
            {ARTICLE_GUIDELINES.map((guide) => (
              <div 
                key={guide.step} 
                className="p-1.5 rounded-sm border border-[#E5E5E5] bg-white flex flex-col md:flex-row hover:border-[#111111] transition-all overflow-hidden gap-1.5"
              >
                {/* Visual Concept Image on Left/Top */}
                <div className="w-full md:w-64 h-48 md:h-auto min-h-[160px] shrink-0 overflow-hidden relative bg-[#F3F1EE] rounded-sm border border-[#E5E5E5]/60">
                  <img 
                    src={GUIDE_IMAGES[guide.step]?.src} 
                    alt={GUIDE_IMAGES[guide.step]?.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 ease-in-out"
                  />
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-sm bg-[#111111] text-white border border-white/20 flex items-center justify-center font-mono font-bold text-xs shadow-md">
                    0{guide.step}
                  </div>
                </div>

                {/* Info area of the article step */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase font-black text-[#7C3AED] tracking-widest block">
                      STAGE 0{guide.step} // PROCESS MANUAL
                    </span>
                    <h4 className="font-sans text-base font-bold text-[#111111] uppercase tracking-tight">
                      {guide.title}
                    </h4>
                    <p className="font-sans text-xs text-[#666666] leading-relaxed">
                      {guide.description}
                    </p>
                  </div>

                  {/* Bullet Tips */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E5E5E5]/40 mt-4">
                    {guide.tips.map((tip, idx) => (
                      <div key={idx} className="flex gap-1.5 text-[10px] text-[#666666] leading-normal font-sans">
                        <span className="text-[#7C3AED] font-black">•</span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
