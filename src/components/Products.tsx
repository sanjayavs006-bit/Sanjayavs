import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { DollarSign, KeyRound, Coins, ChevronRight, Calculator } from 'lucide-react';
import { PRODUCTS } from '../data/content';

const PRODUCT_IMAGES: Record<string, { src: string; alt: string }> = {
  'concrete-earn': {
    src: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    alt: 'Decentralized Vault Network representing premium automated yield-generation.'
  },
  'concrete-borrow': {
    src: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
    alt: 'Sleek protection dome representing safety and automated liquidation prevention.'
  },
  'custody-connect': {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    alt: 'Compliance-ready structural skyscraper representing institutional custodian security.'
  },
  'ctassets': {
    src: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?auto=format&fit=crop&w=800&q=80',
    alt: 'Fluorescent neon metallic shape representing dynamic yield sharing shares.'
  }
};

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);

  return (
    <section id="products" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 03 // PRODUCTS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Core Protocol Solutions
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Product Navigation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Side Menu List */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {PRODUCTS.map((prod) => {
              const isActive = selectedProduct.id === prod.id;
              const iconsMap = {
                'concrete-earn': <DollarSign className="w-4 h-4" />,
                'concrete-borrow': <Calculator className="w-4 h-4" />,
                'custody-connect': <KeyRound className="w-4 h-4" />,
                'ctassets': <Coins className="w-4 h-4" />
              };

              return (
                <button
                  key={prod.id}
                  onClick={() => setSelectedProduct(prod)}
                  className={`w-full text-left p-5 rounded-sm border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                    isActive 
                      ? 'bg-white border-[#111111] shadow-sm' 
                      : 'bg-white/40 border-[#E5E5E5] hover:bg-white hover:border-[#CCCCCC]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#7C3AED] text-white' : 'bg-[#E5E5E5]/60 text-[#666666] group-hover:bg-[#7C3AED]/10 group-hover:text-[#7C3AED]'
                    }`}>
                      {iconsMap[prod.id as keyof typeof iconsMap]}
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-bold text-[#111111]">
                        {prod.name}
                      </h4>
                      <p className="font-sans text-xs text-[#666666] mt-0.5 max-w-[200px] truncate">
                        {prod.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? 'text-[#7C3AED] translate-x-1' : 'text-[#999999] group-hover:translate-x-1'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Interactive Editorial Playground Pane */}
          <div className="lg:col-span-8 bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-10 shadow-sm min-h-[500px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProduct.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left"
              >
                
                {/* Description texts */}
                <div className="md:col-span-6 flex flex-col items-start">
                  <span className="font-mono text-[10px] font-bold text-[#7C3AED] tracking-widest uppercase mb-2">
                    {selectedProduct.shortDesc}
                  </span>
                  <h3 className="font-sans text-2xl font-black text-[#111111] mb-4">
                    {selectedProduct.name}
                  </h3>
                  <p className="font-sans text-sm text-[#666666] leading-relaxed mb-6">
                    {selectedProduct.longDesc}
                  </p>

                  <h5 className="font-sans text-xs font-black text-[#111111] uppercase tracking-wider mb-3">
                    Key Features & Security Benefits
                  </h5>
                  <ul className="flex flex-col gap-2.5">
                    {selectedProduct.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-sans text-[#666666]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-1.5 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right side: Elegant High-Rendering Architectural Concept Image */}
                <div className="md:col-span-6 w-full h-[400px] md:h-full min-h-[380px] flex flex-col justify-between">
                  <div className="w-full h-full min-h-[350px] rounded-sm overflow-hidden border border-[#E5E5E5] relative group/img bg-[#F8F7F5]">
                    <img 
                      src={PRODUCT_IMAGES[selectedProduct.id]?.src} 
                      alt={PRODUCT_IMAGES[selectedProduct.id]?.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale opacity-90 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-700 ease-out scale-102 group-hover/img:scale-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent p-5 text-left">
                      <span className="font-mono text-[9px] text-[#7C3AED] tracking-widest uppercase font-bold mb-1 block">
                        ARCHIVE SCHEMATIC // MODEL: {selectedProduct.id.replace('-', ' ').toUpperCase()}
                      </span>
                      <h4 className="font-sans text-sm font-bold text-white uppercase tracking-tight">
                        {selectedProduct.name} Showcase
                      </h4>
                      <p className="font-sans text-[10px] text-[#CCCCCC] mt-1 leading-normal max-w-sm">
                        {PRODUCT_IMAGES[selectedProduct.id]?.alt}
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
