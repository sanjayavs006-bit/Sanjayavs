import { BookOpen } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDocs: () => void;
}

export default function Footer({ onNavigate, onOpenDocs }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = {
    protocol: [
      { name: 'About Vaults', target: 'about' },
      { name: 'Core Earn Strategy', target: 'products-earn' },
      { name: 'How It Works', target: 'home' },
      { name: 'Security Measures', target: 'about' }
    ],
    community: [
      { name: 'Progression Roles', target: 'roles-rewards' },
      { name: 'Bags Rewards system', target: 'community' },
      { name: 'Weekly Articles', target: 'weekly-articles' },
      { name: 'FAQs Support', target: 'faq' }
    ],
    developer: [
      { name: 'Documentation Hub', action: onOpenDocs },
      { name: 'ctAssets specifications', action: onOpenDocs },
      { name: 'Custody APIs manual', action: onOpenDocs }
    ]
  };

  return (
    <footer className="bg-[#111111] text-[#F3F1EE] pt-16 pb-12 px-6 border-t border-[#E5E5E5]/10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 pb-12 border-b border-[#E5E5E5]/10 text-left">
          
          {/* Column 1: Brand & tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 rounded-sm bg-[#7C3AED] flex items-center justify-center text-white font-mono font-bold text-base">
                C
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                Concrete Protocol
              </span>
            </div>
            <p className="text-xs text-[#999999] leading-relaxed max-w-xs">
              Automated smart vault infrastructure simplifying capital protection, yield rebalancing, and compliance-ready custodian operations for everyone.
            </p>
          </div>

          {/* Column 2: Protocol links */}
          <div className="space-y-3">
            <h5 className="text-[10px] font-black tracking-widest text-[#999999] uppercase">
              Core Protocol
            </h5>
            <ul className="flex flex-col gap-2">
              {links.protocol.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => onNavigate(item.target)}
                    className="text-xs text-[#CCCCCC] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Community links */}
          <div className="space-y-3">
            <h5 className="text-[10px] font-black tracking-widest text-[#999999] uppercase">
              Community Roles
            </h5>
            <ul className="flex flex-col gap-2">
              {links.community.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => onNavigate(item.target)}
                    className="text-xs text-[#CCCCCC] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Documentation actions */}
          <div className="space-y-3">
            <h5 className="text-[10px] font-black tracking-widest text-[#999999] uppercase">
              Developer Wikis
            </h5>
            <ul className="flex flex-col gap-2">
              {links.developer.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={item.action}
                    className="text-xs text-[#CCCCCC] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3 text-[#7C3AED]" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Legal & Copyright bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-[#666666] gap-4">
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center">
            <span>© {currentYear} Concrete Protocol Educational Hub. All rights protected.</span>
            <span className="hidden md:inline text-[#999999]/30">|</span>
            <span className="text-[#999999] leading-none">Non-custodial, open-ledger reference specs.</span>
          </div>

          <div className="flex gap-4 font-mono text-[10px]">
            <span className="text-[#999999]">LATENCY // 0ms</span>
            <span className="text-[#7C3AED] font-bold">● PUBLIC SECURE NODES ACCREDITED</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
