import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ConcreteWatermark from './ConcreteWatermark';
import { ShieldCheck, HardDrive, Key, BellRing, Lock, Shield, Layers } from 'lucide-react';

export default function SecurityInfra() {
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);

  const securityLayers = [
    {
      id: 4,
      name: 'Institutional Compliance (Custody)',
      tech: 'Delegated HSM Signatures // Multi-Sig HSM keys',
      short: 'Qualified Custodian Environment Preservation',
      details: 'Ensures institutional players execute yield-vault transactions directly inside Anchorage or Fireblocks qualified custody hardware modules. Minimizes browser key risk or raw asset exports to hot wallets.',
      icon: Lock,
      color: 'bg-purple-600',
      outline: 'border-purple-200'
    },
    {
      id: 3,
      name: 'Multisig Governance Consensus',
      tech: '5-of-9 Gnosis Multisig Safeguards',
      short: 'Strategic Emergency Interception Protocols',
      details: 'Critical rebalancer calibrations, emergency withdrawal circuits, or vault asset-whitelist adjustments require unified cryptographic consensus signs from five out of nine qualified protocol governance signatories.',
      icon: Key,
      color: 'bg-[#7C3AED]',
      outline: 'border-[#7C3AED]/30'
    },
    {
      id: 2,
      name: 'Automated Guardians (Monitoring)',
      tech: '24/7 Off-Chain Sentinel Scripts',
      short: 'Margin Liquidation Protection Trigger Hooks',
      details: 'Algorithmic oracle monitors constantly stream volatile token valuations and debt levels. If margin indicators fall dangerously low, triggers auto-rebalance pool assets or lock yield revenues to prevent liquidation events.',
      icon: BellRing,
      color: 'bg-amber-600',
      outline: 'border-amber-200'
    },
    {
      id: 1,
      name: 'Isolated Smart Vaults (Execution)',
      tech: 'Solidity ERC-4626 standard // Heavily audited',
      short: 'Non-custodial, peer-reviewed contracts',
      details: 'All depositor reserves are isolated cleanly within specialized ERC-4626 unified yield-bearing vault shares. Upgrades are protected behind timelocks, and raw code remains strictly audited, with zero-sharing pools.',
      icon: HardDrive,
      color: 'bg-emerald-600',
      outline: 'border-emerald-200'
    }
  ];

  return (
    <section id="security-infra" className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#FAF9F6] border-y border-[#E5E5E5] px-6">
      <ConcreteWatermark className="absolute right-4 bottom-4 md:right-16 md:bottom-16 w-32 md:w-56 aspect-[200/440] opacity-[0.055] dark:opacity-[0.035] pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            CHAPTER 08 // DEFENSE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-[#111111] mt-3">
            Security & Infrastructure
          </h2>
          <div className="h-1 w-12 bg-[#7C3AED] mt-6"></div>
        </div>

        {/* Outer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Interactive Visual stack of protection layers */}
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-[10px] text-[#666666] uppercase font-bold tracking-widest block text-left mb-4">
              SECURE DEFENSE STACK // HOVER TO INSPECT PARAMETERS
            </span>

            {/* Simulated interactive stack layers */}
            <div className="flex flex-col gap-3">
              {securityLayers.map((layer, index) => {
                const LayerIcon = layer.icon;
                const isFocused = hoveredLayer === layer.id;

                return (
                  <div
                    key={layer.id}
                    onMouseEnter={() => setHoveredLayer(layer.id)}
                    onMouseLeave={() => setHoveredLayer(null)}
                    onClick={() => setHoveredLayer(layer.id)}
                    className={`p-5 rounded-sm border transition-all duration-300 text-left relative cursor-pointer ${
                      isFocused 
                        ? 'bg-white border-[#111111] shadow-sm translate-x-1.5' 
                        : 'border-[#E5E5E5] bg-white/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Interactive colored badge */}
                      <div className={`w-9 h-9 rounded-sm flex items-center justify-center text-white ${
                        isFocused ? layer.color : 'bg-[#666666]'
                      } transition-colors duration-300`}>
                        <LayerIcon className="w-5 h-5" />
                      </div>

                      <div className="space-y-0.5">
                        <span className="font-mono text-[8px] text-[#999999] tracking-wider block">
                          BARRIER SECURITY LAYER 0{layer.id}
                        </span>
                        <h4 className="font-sans text-sm font-bold text-[#111111]">
                          {layer.name}
                        </h4>
                        <span className="font-sans text-xs text-[#7C3AED] block font-semibold leading-none">
                          {layer.tech}
                        </span>
                      </div>
                    </div>

                    {/* Indicator line */}
                    {isFocused && (
                      <div className={`absolute top-0 right-0 bottom-0 w-1.5 rounded-sm ${layer.color}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Block: Dynamic detailed read-out panel */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-6 sm:p-10 shadow-sm min-h-[380px] flex flex-col justify-between text-left relative overflow-hidden">
              
              <div className="absolute top-4 left-4 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#7C3AED]" />
                <span className="font-mono text-[9px] text-[#999999] tracking-widest uppercase">
                  Audits & Safeguards Manifest
                </span>
              </div>

              <div className="my-6">
                <AnimatePresence mode="wait">
                  {hoveredLayer !== null ? (
                    <motion.div
                      key={hoveredLayer}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Active header block */}
                      {(() => {
                        const target = securityLayers.find(l => l.id === hoveredLayer)!;
                        const TargetIcon = target.icon;
                        return (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#7C3AED]">LAYER 0{target.id} // SECURE ENGINE</span>
                            </div>
                            <h3 className="font-sans text-2xl font-black text-[#111111]">
                              {target.name}
                            </h3>
                            <h5 className="font-semibold text-xs uppercase text-emerald-600 font-sans tracking-wide">
                              {target.short}
                            </h5>

                            <p className="font-sans text-sm text-[#666666] leading-relaxed pt-2">
                              {target.details}
                            </p>
                          </>
                        );
                      })()}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4 py-6"
                    >
                      <Layers className="w-10 h-10 text-[#7C3AED] mb-2" />
                      <h3 className="font-sans text-xl font-bold text-[#111111]">
                        Robust Defense-in-Depth Parameters
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#666666] leading-relaxed">
                        Concrete Protocol wraps user vault assets within separate isolated, rigorously reviewed, and programmatically bounded security modules.
                      </p>
                      <div className="p-4 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm">
                        <span className="font-sans text-[10px] font-bold text-[#111111] uppercase block mb-1">
                          🔒 CONTINUOUS VERIFIABLE STANDARDS
                        </span>
                        <p className="font-sans text-xs text-[#666666] leading-normal">
                          All contracts comply strictly with standard non-custodial specifications (ERC-4626) and undergo dual independent audit processes prior to production deployments.
                        </p>
                      </div>
                      <span className="font-sans text-[11px] text-purple-600 italic font-semibold">
                        *Hover over or tap any defensive layer on the left side to drill down on active tech specs.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Visual footer details */}
              <div className="border-t border-[#E5E5E5] pt-4.5 flex justify-between items-center text-[9px] font-mono text-[#999999]">
                <span>ORACLE RESOLUTION: INVARIANT CALIBRATED OK</span>
                <span>AUDIT SECURED // 1-TO-1 RESERVES MANIFEST</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
