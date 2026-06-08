import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, ShieldCheck, KeyRound, Coins, ChevronRight, Play, ArrowRightLeft, Percent, Calculator } from 'lucide-react';
import { PRODUCTS } from '../data/content';

const PRODUCT_IMAGES: Record<string, { src: string; alt: string }> = {
  'concrete-earn': {
    src: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    alt: 'Decentralized Vault Network representing premium automated yield generation.'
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
  
  // Interactive Simulator States
  // 1. Earn State
  const [depositAmount, setDepositAmount] = useState(1000);
  const [calcYears, setCalcYears] = useState(3);
  const earnApy = 14.8; // 14.8% APY
  const totalYield = depositAmount * (Math.pow(1 + earnApy / 100, calcYears) - 1);
  const totalAmount = depositAmount + totalYield;

  // 2. Borrow State
  const [collateralValue, setCollateralValue] = useState(2500); // Slider for asset value
  const borrowAmount = 1000;
  const ltvRatio = (borrowAmount / collateralValue) * 100;
  const healthFactor = collateralValue / (borrowAmount * 1.5); // 1.5 liquidation ratio
  const liquidationThreshold = 1500;
  
  // 3. Custody State
  const [hsmSigned, setHsmSigned] = useState(false);
  const [custodyProgress, setCustodyProgress] = useState<'idle' | 'signing' | 'vaulting' | 'settled'>('idle');

  // 4. ctAsset index states
  const [rawAssetAmount, setRawAssetAmount] = useState(100);
  const multipliers = [1.00, 1.08, 1.15, 1.25];
  const activeMultiTier = 2; // Day 90

  const handleCustodyAction = () => {
    setCustodyProgress('signing');
    setTimeout(() => {
      setCustodyProgress('vaulting');
      setTimeout(() => {
        setCustodyProgress('settled');
      }, 1000);
    }, 1000);
  };

  const resetCustody = () => {
    setCustodyProgress('idle');
  };

  return (
    <section id="products" className="py-14 sm:py-20 lg:py-28 bg-[#F3F1EE] px-6">
      <div className="max-w-7xl mx-auto">
        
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

                  {/* Category Image Accent representation */}
                  <div className="mt-6 w-full h-[150px] rounded-sm overflow-hidden border border-[#E5E5E5] relative group/img">
                    <img 
                      src={PRODUCT_IMAGES[selectedProduct.id]?.src} 
                      alt={PRODUCT_IMAGES[selectedProduct.id]?.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale opacity-80 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-500 ease-out scale-102 group-hover/img:scale-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-left">
                      <span className="font-mono text-[9px] text-[#FAFAFA] tracking-wider uppercase">
                        ARCHIVE VISUAL // {selectedProduct.id.replace('-', ' ').toUpperCase()} // SIMULATOR SYNERGY
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right side: Interactive Sandbox widgets based on active product */}
                <div className="md:col-span-6 w-full h-full bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm p-5 shadow-inner">
                  
                  {/* Earn Sandbox: compound yield simulation */}
                  {selectedProduct.visualType === 'earn' && (
                    <div className="flex flex-col text-left h-full justify-between">
                      <div className="flex items-center gap-1.5 border-b border-[#E5E5E5] pb-3 mb-4">
                        <Percent className="w-4 h-4 text-[#7C3AED]" />
                        <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                          Vault Yield Compounder
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="space-y-4 mb-4">
                        <div>
                          <div className="flex justify-between text-xs font-sans mb-1.5">
                            <span className="text-[#666666]">Deposit (USDC)</span>
                            <span className="font-mono font-bold text-[#111111]">${depositAmount.toLocaleString()}</span>
                          </div>
                          <input
                            type="range"
                            min="100"
                            max="10000"
                            step="100"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(Number(e.target.value))}
                            className="w-full accent-[#7C3AED]"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-sans mb-1.5">
                            <span className="text-[#666666]">Timeframe</span>
                            <span className="font-mono font-bold text-[#111111]">{calcYears} Years</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="5"
                            value={calcYears}
                            onChange={(e) => setCalcYears(Number(e.target.value))}
                            className="w-full accent-[#7C3AED]"
                          />
                        </div>
                      </div>

                      {/* Display calculations */}
                      <div className="bg-white rounded-sm p-4 border border-[#E5E5E5] space-y-3 shadow-xs">
                        <div className="flex justify-between text-xs font-sans">
                          <span className="text-[#666666]">Base Strategy APY:</span>
                          <span className="font-mono font-bold text-emerald-600">~{earnApy}%</span>
                        </div>
                        <div className="flex justify-between text-xs font-sans">
                          <span className="text-[#666666]">Total Earned Yield:</span>
                          <span className="font-mono font-bold text-[#7C3AED]">+${totalYield.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-[#E5E5E5] pt-2.5 flex justify-between items-center">
                          <span className="font-sans text-xs font-bold text-[#111111]">Redeemable:</span>
                          <span className="font-mono text-base font-black text-[#111111]" id="redeemable-amount">
                            ${totalAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 font-mono text-[9px] text-[#999999] text-center uppercase tracking-wide">
                        *Values computed recursively using vault index growth constants.
                      </div>
                    </div>
                  )}

                  {/* Borrow Sandbox: Safe Liquid Protection */}
                  {selectedProduct.visualType === 'borrow' && (
                    <div className="flex flex-col text-left h-full">
                      <div className="flex items-center gap-1.5 border-b border-[#E5E5E5] pb-3 mb-4">
                        <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
                        <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                          Liquidation Safeguard Demo
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="space-y-4 mb-4">
                        <div className="bg-white p-3 rounded-sm border border-[#E5E5E5]">
                          <div className="flex justify-between text-[11px] font-sans mb-1">
                            <span className="text-[#666666]">Simulated Collateral:</span>
                            <span className="font-mono font-bold text-[#111111]">${collateralValue} USDC</span>
                          </div>
                          <input
                            type="range"
                            min="1100"
                            max="3000"
                            step="50"
                            value={collateralValue}
                            onChange={(e) => setCollateralValue(Number(e.target.value))}
                            className="w-full accent-purple-600"
                          />
                          <div className="flex justify-between text-[10px] font-mono text-[#666666] mt-1">
                            <span>Down Market</span>
                            <span>Stable Market</span>
                          </div>
                        </div>
                      </div>

                      {/* Metric Display */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-white p-2.5 rounded-sm border border-[#E5E5E5] text-center">
                          <span className="font-sans text-[10px] text-[#999999] uppercase block mb-1">
                            LTV Ratio
                          </span>
                          <span className="font-mono text-sm font-bold text-[#111111]">
                            {ltvRatio.toFixed(1)}%
                          </span>
                        </div>
                        <div className="bg-white p-2.5 rounded-sm border border-[#E5E5E5] text-center">
                          <span className="font-sans text-[10px] text-[#999999] uppercase block mb-1">
                            Health Factor
                          </span>
                          <span className={`font-mono text-sm font-bold ${
                            healthFactor > 1.3 ? 'text-emerald-600' : healthFactor > 1.05 ? 'text-amber-500' : 'text-red-500'
                          }`}>
                            {healthFactor.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Auto Shield Reaction Notice */}
                      <div className={`p-4.5 rounded-sm border text-xs font-sans ${
                        collateralValue <= liquidationThreshold
                          ? 'bg-purple-50 border-purple-200 text-[#7C3AED]'
                          : 'bg-white border-[#E5E5E5] text-[#666666]'
                      }`}>
                        {collateralValue <= liquidationThreshold ? (
                          <div className="flex flex-col gap-1 inline-block">
                            <span className="font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                              🛡️ CONCRETE SAFEGUARD ARMED
                            </span>
                            <p className="leading-tight">
                              Collateral values fell close to threshold. Vault safety script auto-channels Earn interest yields to collateral pool, reinforcing active safety index factor!
                            </p>
                          </div>
                        ) : (
                          <p className="leading-tight text-center">
                            Collateral values are safe. Slide token values down to simulate automated rebalancing triggers in real time.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Custody Connect Sandbox */}
                  {selectedProduct.visualType === 'custody' && (
                    <div className="flex flex-col text-left h-full justify-between">
                      <div className="flex items-center gap-1.5 border-b border-[#E5E5E5] pb-3 mb-4">
                        <KeyRound className="w-4 h-4 text-[#7C3AED]" />
                        <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                          Delegated HSM Vault Signer
                        </span>
                      </div>

                      {/* HSM Simulation States */}
                      <div className="space-y-4 my-2">
                        <div className="bg-white p-4.5 rounded-sm border border-[#E5E5E5] space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-sans text-[#666666]">HSM KEY CARD STATE</span>
                            <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                              custodyProgress === 'settled' ? 'bg-green-100 text-green-700' : 'bg-[#F3F1EE] text-[#666666]'
                            }`}>
                              {custodyProgress.toUpperCase()}
                            </span>
                          </div>

                          <div className="flex flex-col gap-1 border-t border-[#E5E5E5]/60 pt-2.5">
                            <div className="flex items-center gap-2">
                              <div className={`w-2.5 h-2.5 rounded-full ${custodyProgress !== 'idle' ? 'bg-[#7C3AED]' : 'bg-gray-300'}`}></div>
                              <span className="text-xs font-sans text-[#111111]">1. Request HSM Signature auth</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-2.5 h-2.5 rounded-full ${custodyProgress === 'vaulting' || custodyProgress === 'settled' ? 'bg-[#7C3AED]' : 'bg-gray-300'}`}></div>
                              <span className="text-xs font-sans text-[#111111]">2. Relayer locks on-chain delegation block</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className={`w-2.5 h-2.5 rounded-full ${custodyProgress === 'settled' ? 'bg-emerald-500' : 'bg-gray-300'}`}></div>
                              <span className="text-xs font-sans text-[#111111]">3. Custodian assets start capturing yields</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Trigger Buttons */}
                      <div className="space-y-2">
                        {custodyProgress === 'idle' && (
                          <button
                            onClick={handleCustodyAction}
                            className="w-full py-3 rounded-sm bg-[#111111] hover:bg-[#7C3AED] text-white font-sans text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            Trigger Mock HSM Handshake Sign
                          </button>
                        )}
                        {custodyProgress === 'signing' && (
                          <button className="w-full py-3 rounded-sm bg-[#E5E5E5] text-[#999999] font-sans text-xs font-bold flex items-center justify-center gap-1.5 pointer-events-none">
                            Signing programmatic HSM block...
                          </button>
                        )}
                        {custodyProgress === 'vaulting' && (
                          <button className="w-full py-3 rounded-sm bg-[#E5E5E5] text-[#999999] font-sans text-xs font-bold flex items-center justify-center gap-1.5 pointer-events-none animate-pulse">
                            Routing to secure isolation vaults...
                          </button>
                        )}
                        {custodyProgress === 'settled' && (
                          <div className="space-y-2">
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-sm text-xs font-sans leading-tight">
                              🔒 Successful Multi-sig Handshake! Custodian capital successfully routed into optimized vault with complete institutional compliance tracking.
                            </div>
                            <button
                              onClick={resetCustody}
                              className="w-full py-2 border border-[#E5E5E5] hover:border-[#111111] text-[#666666] hover:text-[#111111] font-sans text-[11px] font-bold rounded-sm transition-all cursor-pointer"
                            >
                              Reset Simulation
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ctAsset indexing Sandbox */}
                  {selectedProduct.visualType === 'ctassets' && (
                    <div className="flex flex-col text-left h-full justify-between">
                      <div className="flex items-center gap-1.5 border-b border-[#E5E5E5] pb-3 mb-4">
                        <Coins className="w-4 h-4 text-[#7C3AED]" />
                        <span className="font-mono text-[10px] font-bold text-[#111111] uppercase tracking-wider">
                          Exchange Multiplier Growth Index
                        </span>
                      </div>

                      {/* Display Ledger math */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-sans">
                          <span className="text-[#666666]">Raw Asset Quantity (USDC):</span>
                          <input
                            type="number"
                            value={rawAssetAmount}
                            onChange={(e) => setRawAssetAmount(Math.max(1, Number(e.target.value)))}
                            className="bg-white border border-[#E5E5E5] rounded-sm p-1 w-20 font-mono text-center font-bold text-[#111111] focus:ring-1 focus:ring-[#7C3AED] focus:outline-none"
                          />
                        </div>

                        {/* Interactive Timestep Ledger */}
                        <div className="border border-[#E5E5E5] rounded-sm bg-white overflow-hidden text-[11px]">
                          <div className="grid grid-cols-4 bg-[#F3F1EE] border-b border-[#E5E5E5] p-2 text-center font-mono font-bold text-[#666666]">
                            <span>TIMESTEP</span>
                            <span>INDEX MULT</span>
                            <span>ctUSDC COINS</span>
                            <span>REDEEM VALUE</span>
                          </div>

                          <div className="divide-y divide-[#E5E5E5]">
                            <div className="grid grid-cols-4 p-2 text-center items-center">
                              <span className="font-mono text-[#666666]">Day 1</span>
                              <span className="font-mono font-semibold">1.00x</span>
                              <span className="font-mono text-[#666666]">{rawAssetAmount}</span>
                              <span className="font-mono font-bold text-[#111111]">${(rawAssetAmount * 1.00).toFixed(0)} USDC</span>
                            </div>
                            <div className="grid grid-cols-4 p-2 text-center items-center">
                              <span className="font-mono text-[#666666]">Day 30</span>
                              <span className="font-mono font-semibold text-emerald-600">1.08x</span>
                              <span className="font-mono text-[#666666]">{rawAssetAmount}</span>
                              <span className="font-mono font-bold text-emerald-600">${(rawAssetAmount * 1.08).toFixed(1)} USDC</span>
                            </div>
                            <div className="grid grid-cols-4 p-2 text-center items-center bg-[#7C3AED]/5 border-l-2 border-[#7C3AED]">
                              <span className="font-mono text-[#7C3AED] font-bold">Day 90 *</span>
                              <span className="font-mono font-semibold text-[#7C3AED]">1.15x</span>
                              <span className="font-mono text-[#7C3AED]">{rawAssetAmount}</span>
                              <span className="font-mono font-bold text-[#7C3AED]">${(rawAssetAmount * 1.15).toFixed(1)} USDC</span>
                            </div>
                            <div className="grid grid-cols-4 p-2 text-center items-center">
                               <span className="font-mono text-[#666666]">Day 180</span>
                              <span className="font-mono font-semibold text-[#7C3AED]">1.25x</span>
                              <span className="font-mono text-[#666666]">{rawAssetAmount}</span>
                              <span className="font-mono font-bold text-[#7C3AED]">${(rawAssetAmount * 1.25).toFixed(1)} USDC</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Descriptive Caption explaining index valuation */}
                      <p className="font-sans text-[11px] text-[#666666] leading-relaxed mt-4">
                        Unlike traditional tokens that inflate supplies by minting inflationary secondary rewards, ctAssets grow in index density. Your ctUSDC balance stays constant, but the redemption multiplier steadily compounds yields directly back into the core underlying asset.
                      </p>
                    </div>
                  )}

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
