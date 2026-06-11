import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Search, Check, Copy, ArrowLeft, ArrowRight, 
  Award, Sparkles, RefreshCw, CheckCircle2, ChevronRight, 
  HelpCircle, ChevronDown, AlertTriangle, Play, Info, 
  ThumbsUp, ExternalLink, Settings, Shield, Zap, TrendingUp,
  ArrowRightLeft, FileText, CheckCircle, Database, HelpCircle as HelpIcon
} from 'lucide-react';

interface DocHubProps {
  searchQuery: string;
}

interface Lesson {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readingTime: string;
  overview: string;
  objectives: string[];
  coreConcept: {
    title: string;
    description: string;
    callout: string;
  };
  steps: {
    title: string;
    desc: string;
  }[];
  benefits: string[];
  example: {
    userAction: string;
    protocolAction: string;
    result: string;
    outcome: string;
  };
  notes: {
    warning: string;
    info: string;
    bestPractice: string;
  };
  summaryPoints: string[];
  quiz: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
}

// 19 Premium Monochrome/Editorial Editorial images with luxury minimalism
const EDITORIAL_IMAGES: Record<string, string> = {
  'welcome': 'https://images.unsplash.com/photo-1497366216548-37526070297c',
  'what-is-concrete': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
  'problems-solved': 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e',
  'core-architecture': 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c',
  'concrete-earn': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
  'understanding-ctassets': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
  'concrete-borrow': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
  'custody-connect': 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5',
  'xp-system': 'https://images.unsplash.com/photo-1542744173-8e0ee26d22dd',
  'reputation-progression': 'https://images.unsplash.com/photo-1518481612222-68bbe828ecd1',
  'contributions': 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678',
  'defi-basics': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72',
  'liquidity-pools': 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4',
  'yield-apy': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
  'lending-collateral': 'https://images.unsplash.com/photo-1447968954315-3f0c44f7313c',
  'staking-restaking': 'https://images.unsplash.com/photo-1563986768609-322da13575f3',
  'risk-management': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
  'future-of-defi': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
  'faq': 'https://images.unsplash.com/photo-1557200134-90327ee9fafa'
};

// 19 Curriculum Lessons
const LESSONS: Lesson[] = [
  {
    id: 'welcome',
    title: 'Welcome to Concrete',
    category: 'Getting Started',
    difficulty: 'Beginner',
    readingTime: '2 min',
    overview: 'Welcome to the future of automated capital rebalancing. Let\'s embark on an interactive educational journey to master yield generation in modern blockchains.',
    objectives: [
      'Understand Concrete ecosystem goals',
      'Learn standard protocol navigation paths',
      'Discover dynamic XP achievement milestones',
      'Set up your educational study routine'
    ],
    coreConcept: {
      title: 'Decentralized Capital Orchestration',
      description: 'Concrete removes the complexities of manual staking, rate checks, and gas swaps by packing elite strategies into automated on-chain vaults.',
      callout: 'Consistency is rewarded. Logging in daily and reading structural chapters activates your profile multiplier.'
    },
    steps: [
      { title: 'Create Profile', desc: 'Secure your study identity with local decentralized metrics.' },
      { title: 'Explore Dashboard', desc: 'Navigate dynamic yield indexes, ctAssets, and borrow safety meters.' },
      { title: 'Study Chapters', desc: 'Complete interactive checkpoints to gather experiential elements.' },
      { title: 'Claim Rewards', desc: 'Accumulate milestone XP and premium community badges.' }
    ],
    benefits: [
      'Automated yield selection',
      'Linear multiplier compounding',
      'Real-time liquidation buffer protection',
      'Seamless multi-sig custodian bridges'
    ],
    example: {
      userAction: 'Onboards to the interactive learning hub',
      protocolAction: 'Initializes a local progress tracking ledger',
      result: 'Active streak multiplier matches first activities',
      outcome: 'User gathers basic XP and unlocks beginner modules'
    },
    notes: {
      warning: 'Never share personal seed phrases or keys with anybody claiming to represent tech support.',
      info: 'Your learning status persists locally and updates immediately upon completing lessons.',
      bestPractice: 'Proceed sequentially through chapters to build solid compounding background.'
    },
    summaryPoints: [
      'The learning portal is built for sequential education.',
      'XP tracks your genuine educational consistency.',
      'Elite ranks elevate your standing in premium circles.'
    ],
    quiz: {
      question: 'What is the absolute primary objective of the Concrete learning academy?',
      options: [
        'Providing rapid trading signals for high-risk assets',
        'Educating you on passive on-chain rebalancing and capital guards',
        'Selling physical gold and traditional brokerage bonds',
        'Hosting interactive lottery events and airdrop grids'
      ],
      answerIndex: 1,
      explanation: 'Concrete focus is educational, teaching users safe automated strategies, risk controls, and yield vault mechanics.'
    }
  },
  {
    id: 'what-is-concrete',
    title: 'What is Concrete Protocol',
    category: 'Protocol Fundamentals',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Explore the core mission of Concrete: a decentralized vault platform engineered to eliminate manual rate tracking and fragmentation in DeFi.',
    objectives: [
      'Define automated multi-protocol pooling',
      'Distinguish static staking from active rebalancing',
      'Learn how interest-bearing derivatives operate',
      'Examine cross-chain compliance layers'
    ],
    coreConcept: {
      title: 'Fluid Liquidity Optimization',
      description: 'Concrete pools user assets under automated smart contracts that evaluate interest margins to move liquidity into top-performing protocols collectively.',
      callout: 'Rebalancing is executed in massive bundled blocks, totally bypassing individual gas expenditures.'
    },
    steps: [
      { title: 'Submit Liquidity', desc: 'Settle capital into zero-friction vaults (Aave, Morpho).' },
      { title: 'Acquire Receipts', desc: 'Retrieve ctAssets representing your linear interest stake.' },
      { title: 'Continuous Compounding', desc: 'Yield accumulates directly raises the underlying exchange multiplier.' },
      { title: 'Instant Redemption', desc: 'Liquidate ctAssets back to master tokens with full rewards intact.' }
    ],
    benefits: [
      'Zero manual transaction overheads',
      'Institutional safety vetting',
      'Unrestricted liquid withdraws',
      '24/7 automated oracle protection'
    ],
    example: {
      userAction: 'Deposits 1,000 USDC into the stablecoin vault',
      protocolAction: 'Mints equivalent ctUSDC at the active multiplier Index',
      result: 'USDC starts farming compound rates collectively',
      outcome: 'Depositor redeems ctUSDC for 1,080 USDC after yield cycles'
    },
    notes: {
      warning: 'Yield coefficients vary depending on decentralized borrow demands.',
      info: 'ctAssets are ERC-20 compatible, enabling transfers across standard Web3 tools.',
      bestPractice: 'Retain your deposit shares to fully capture long-term compounding.'
    },
    summaryPoints: [
      'Concrete aggregates rates from top audited Web3 money pools.',
      'Manual monitoring is replaced with algorithmic smart vaulting.',
      'Capital remains fully liquid via tradeable receipt ctAssets.'
    ],
    quiz: {
      question: 'How does Concrete optimize yields on behalf of vault depositors?',
      options: [
        'By locking assets in a single bank forever without changes',
        'By algorithmically rebalancing pooled capital across leading lending markets',
        'By asking users to manually pay gas for shifting positions every hour',
        'By speculation on volatile stock derivatives'
      ],
      answerIndex: 1,
      explanation: 'Concrete automatically rotates pooled liquidity to maximize returns, distributing gas fees across all participants combined.'
    }
  },
  {
    id: 'problems-solved',
    title: 'Problems Concrete Solves',
    category: 'Protocol Fundamentals',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Examine high transaction friction, sudden margin liquidations, and compliant access gaps, and how Concrete systematically repairs them.',
    objectives: [
      'Evaluate gas cost drains on individual depositors',
      'Dissect the mechanics of devastating margin liquidations',
      'Analyze compliance barriers for regulated custodians',
      'Understand algorithmic risk mediation frameworks'
    ],
    coreConcept: {
      title: 'Structural Friction Remediation',
      description: 'By shifting from isolated personal actions to automated pooled rebalancing, Concrete shields users from complex gas metrics and liquidations.',
      callout: 'Most individual yield farmers lose over 15% of their total interest solely to manual transaction gas costs.'
    },
    steps: [
      { title: 'Bundled Gas Handling', desc: 'Pool actions to reduce gas burdens by up to 90% per user.' },
      { title: 'Collateral Protection', desc: 'Deploy proactive buffer channels to guard borrow lines.' },
      { title: 'Private Custody Bridge', desc: 'Keep custodian admin keys safe and off-chain.' },
      { title: 'Dynamic Fee Structures', desc: 'Protocol alignment: charges are scaled on profits, not principal.' }
    ],
    benefits: [
      'Gas expense centralization limits',
      'Liquidation threshold isolation',
      'Compliant enterprise accounting API',
      'High collateral conversion speeds'
    ],
    example: {
      userAction: 'Borrower undergoes sudden market price downswings',
      protocolAction: 'System channels vault interests to buy down active debt margins',
      result: 'Collateral health metric rebounds over danger lines',
      outcome: 'The position is saved without severe liquidation penalties'
    },
    notes: {
      warning: 'Extreme market flash-crashes may trigger standard base layers.',
      info: 'Custodian hooks are compliance-audited to preserve regulatory guidelines.',
      bestPractice: 'Configure custom alerts to keep your margin ratio above 1.4.'
    },
    summaryPoints: [
      'High gas is resolved via collective transaction bundling.',
      'Liquidations are guarded through real-time rate adjustments.',
      'Institutional silos are opened with secure custodian APIs.'
    ],
    quiz: {
      question: 'How does Concrete shield borrowers from sudden liquidation thresholds?',
      options: [
        'By pausing the blockchain network during price drop periods',
        'By auto-routing earned vault interest to repay active debts and guard ratios',
        'By requiring borrowers to sign collateral over to personal support agents',
        'By deleting the history of the active borrow line'
      ],
      answerIndex: 1,
      explanation: 'Concrete Earn interest is dynamically funneled to collateral lines to increase health scores during spikes in market volatility.'
    }
  },
  {
    id: 'core-architecture',
    title: 'Core Architecture',
    category: 'Protocol Fundamentals',
    difficulty: 'Advanced',
    readingTime: '4 min',
    overview: 'Analyze the secure, isolated smart contract layout that isolates strategy execution from primary deposit custody blocks.',
    objectives: [
      'Trace basic deposit execution lines',
      'Explain storage versus action contract modularity',
      'Examine decentralized Oracle Price feed paths',
      'Review administrative multi-sig circuit breakers'
    ],
    coreConcept: {
      title: 'Decoupled State Modularity',
      description: 'Storage contracts hold raw assets and never interact with external APIs. Separate Strategy Adapters execute actions, achieving peak architectural safety.',
      callout: 'An upgrade to a strategy adapter can never compromise the underlying vault tokens.'
    },
    steps: [
      { title: 'Deposit Gate', desc: 'Vault verifies assets and logs current ledger state.' },
      { title: 'Oracle Price Scan', desc: 'Pull real-time, tamper-proof valuations via Chainlink nodes.' },
      { title: 'Adapter Evaluation', desc: 'Smart router ranks lending strategies by audited net APY.' },
      { title: 'Execution Hook', desc: 'Capital shifts securely to target decentralized vaults.' }
    ],
    benefits: [
      'Isolated smart contract code',
      'Instant Oracle validation structures',
      'Easily upgradeable adapter catalog',
      'Decentralized emergency blocks'
    ],
    example: {
      userAction: 'Initiates a capital withdrawal command',
      protocolAction: 'Adapter pulls tokens from Morpho, deposits to Custody Vault',
      result: 'ctAssets are burned while primary stablecoins release',
      outcome: 'Funds settle in user wallet with zero slippage gaps'
    },
    notes: {
      warning: 'Manipulated or stale oracles will trigger immediate vault freezes.',
      info: 'Every operational adapter is externally audited by three security organizations.',
      bestPractice: 'Monitor public block explorers to inspect adapter addresses manually.'
    },
    summaryPoints: [
      'Separating storage and logic preserves asset safety.',
      'Price integrity is guarded through multi-source Oracles.',
      'Emergency switches exist to pause adapters during major DeFi hacks.'
    ],
    quiz: {
      question: 'What is the primary benefit of separating Storage Vaults from Strategy Adapters?',
      options: [
        'It speeds up transaction speeds on slow networks',
        'Logic upgrades or strategy issues can never access or freeze storage vaults',
        'It hides financial histories from public search networks',
        'It allows managers to spend funds on secondary markets'
      ],
      answerIndex: 1,
      explanation: 'Decoupled modularity limits vulnerability vectors by protecting the primary storage contracts if an external strategy fails.'
    }
  },
  {
    id: 'concrete-earn',
    title: 'Concrete Earn',
    category: 'Products',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Learn how our flagship automated yield product continuously targets risk-diversified interest pools.',
    objectives: [
      'Select vault risk thresholds matching needs',
      'Examine capital aggregation splits',
      'Track historical yield curves',
      'Understand performance-aligned pricing models'
    ],
    coreConcept: {
      title: 'Institutional Grade Aggregation',
      description: 'Concrete Earn gathers stable deposits and deploys them to high-liquidity channels, continuously auto-compounding the captured fees.',
      callout: 'Fees are solely levied on vault-generated profits, aligning dev goals and active users.'
    },
    steps: [
      { title: 'Identify Target', desc: 'Browse available vaults (e.g., ctUSDC, ctUSDT, ctETH).' },
      { title: 'Receive Receipt', desc: 'Molded ctAssets reflect your liquid ownership shares.' },
      { title: 'Compound Run', desc: 'System automatically reinvests captured yield fees.' },
      { title: 'Instant Unlock', desc: 'Withdraw returns plus interest linearly at any hour.' }
    ],
    benefits: [
      '100% passive yield routing',
      'Diversification across top protocols',
      'Zero manual compound gas fees',
      'Simple direct exit pathways'
    ],
    example: {
      userAction: 'Selects the Moderate Risk USDC Earn vault',
      protocolAction: 'Splits capital between Aave lending and Uniswap stable LP',
      result: 'Compounding APY locks at highly consistent 9.8% rate',
      outcome: 'The user accumulates interests daily without manual tasks'
    },
    notes: {
      warning: 'Dynamic APYs adjust according to global money market ratios.',
      info: 'Deposits undergo instant liquid accounting without locks.',
      bestPractice: 'Maintain deposits during consolidation phases to compound returns.'
    },
    summaryPoints: [
      'Earn completely removes manual farming tasks.',
      'Capital splits prioritize high-security, top-liquidity portals.',
      'Profits buy back underlying shares to bolster ctAsset value.'
    ],
    quiz: {
      question: 'How are protocol fees calculated inside Concrete Earn vaults?',
      options: [
        'A high flat joining fee charged on your primary deposit',
        'A percentage charged strictly on generated profits, meaning zero risk to principal',
        'A mandatory monthly subscription fee billed via cards',
        'Fees are selected at random every block'
      ],
      answerIndex: 1,
      explanation: 'Performance-aligned structures ensure fees are only drawn from generated interest profits, keeping primary deposits untouched.'
    }
  },
  {
    id: 'understanding-ctassets',
    title: 'Understanding ctAssets',
    category: 'Products',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Unpack the mechanics of interest-bearing receipt tokens that grow in backing value over time.',
    objectives: [
      'Contrast drips with index multiplier tokens',
      'Calculate redemption value appreciation',
      'Transact receipts on external dApps',
      'Audit the underlying reserve backing stats'
    ],
    coreConcept: {
      title: 'Acruing Multiplier Index Method',
      description: 'Rather than clogging wallets with volatile secondary coins, yield accrues straight into the ctAsset exchange multiplier, ensuring streamlined tax tracking.',
      callout: '100 ctUSDC will ALWAYS redeem for more than 100 USDC after a compounding cycle completes.'
    },
    steps: [
      { title: 'Farming Run', desc: 'Vault earns interest from decentralized money markets.' },
      { title: 'Reserve Expansion', desc: 'Global vault pools grow in standard assets backing.' },
      { title: 'Multiplier Update', desc: 'Exchange ratio climbs (e.g., 1.00 -> 1.08 USDC per ctUSDC).' },
      { title: 'Extract Profits', desc: 'Redeem liquid ctUSDC for expanded raw USDC balances.' }
    ],
    benefits: [
      'Streamlined gas-free tax reporting',
      'No secondary reward token sell-offs',
      'Usable representation in secondary DeFi',
      'Constant linear value growth'
    ],
    example: {
      userAction: 'Deposits 10,000 USDC on Day 1 at 1:1 asset multiplier index',
      protocolAction: 'Vault captures interest from Compound and Morpho over 90 days',
      result: 'The redemptive multiplier index scales to 1.12 USDC',
      outcome: 'User redeems 10,000 ctUSDC for 11,200 USDC safely'
    },
    notes: {
      warning: 'Avoid selling ctAssets to low-liquidity secondary pools below the fair index pricing.',
      info: 'The smart contract index updates automatically several times every 24 hours.',
      bestPractice: 'Check current index redemption multiplier ratios on the official status monitor.'
    },
    summaryPoints: [
      'Yield builds directly into the ctAsset value multiplier.',
      'Users avoid claiming complex, gas-heavy visual reward tokens.',
      'ctAssets remain fully liquid, modular, and tradeable.'
    ],
    quiz: {
      question: 'What happens to your ctAsset balance as interest aggregates in the vault?',
      options: [
        'Your token count multiplies while their prices drop',
        'Your token count remains stable but each token redeems for a larger quantity of primary assets',
        'Your assets are locked and cannot be moved for a year',
        'They are traded for high-risk alternative tokens'
      ],
      answerIndex: 1,
      explanation: 'The exchange multiplier increases, meaning each ctAsset represents a growing claim on the underlying vault stablecoin reserves.'
    }
  },
  {
    id: 'concrete-borrow',
    title: 'Concrete Borrow',
    category: 'Products',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Discover our advanced credit platform offering protective safeguards to prevent liquidation spikes.',
    objectives: [
      'Draw secure liquid loans against key assets',
      'Define collateral ratios and Loan-To-Value safety margins',
      'Activate automated yield-offset interest channels',
      'Deploy defensive margin padding structures'
    ],
    coreConcept: {
      title: 'Sentry Protected Borrowing',
      description: 'Concrete Borrow mitigates risk by redirecting active yield from Earn vaults to automatically pay down debt margins if market volatility expands.',
      callout: 'A dynamic health ratio keeps your assets safe and working even during overnight market drawdowns.'
    },
    steps: [
      { title: 'Collateral Deposit', desc: 'Insert high-grade assets to establish loan capacity.' },
      { title: 'Draw Liquidity', desc: 'Receive USDC or major tokens immediately in your wallet.' },
      { title: 'Set Sentry Guard', desc: 'Link corresponding yield channels to debt repayment hooks.' },
      { title: 'Buffer Offset', desc: 'Profits automatically offset interest costs or scale margin buffers.' }
    ],
    benefits: [
      'Shield against sudden liquidate events',
      'Favorable interest offsets',
      'No upfront credit scores needed',
      'Retain asset upside benefits'
    ],
    example: {
      userAction: 'Stakes 10,000 ctUSDC and borrows 5,000 USDC',
      protocolAction: 'System monitors margin health on-chain hourly',
      result: 'USDC market fluctuations contract your collateral position values',
      outcome: 'System funnels compound yields into debt line, preserving safety scores'
    },
    notes: {
      warning: 'Extremely sharp downward price action may trigger standard base protections.',
      info: 'Your collateral continues to draw interest even while supporting active credit lines.',
      bestPractice: 'Keep loans inside conservative ranges (below 60% LTV) to maximize buffer durability.'
    },
    summaryPoints: [
      'Borrowing retains primary asset long-term advantages.',
      'Active sentinel engines constantly evaluate liquidation margins.',
      'Compound yields are funneled programmatically to protect health values.'
    ],
    quiz: {
      question: 'How does Concrete Borrow help reduce the actual interest cost of a loan?',
      options: [
        'By skipping standard blockchain transaction logs',
        'By utilizing active collateral yield to systematically offset borrowing fees',
        'By charging high subscription rates to secondary users',
        'By requiring manual wire transfers to credit banks'
      ],
      answerIndex: 1,
      explanation: 'Collateral locked in Concrete continues to earn interest, which is automatically channeled to offset borrow rates.'
    }
  },
  {
    id: 'custody-connect',
    title: 'Custody Connect',
    category: 'Products',
    difficulty: 'Advanced',
    readingTime: '4 min',
    overview: 'Examine compliant institutional channels making Web3 yields securely accessible to traditional asset managers.',
    objectives: [
      'Address key custody limitations for corporate capital pools',
      'Understand programmatic secure HSM hardware commands',
      'Monitor compliant accounting API integrations',
      'Deploy direct-to-vault settlement networks'
    ],
    coreConcept: {
      title: 'Silo-Free Custody Integration',
      description: 'Capital remains inside licensed cold facilities like Fireblocks while authorized smart adapters deploy assets programmatically to selected storage vaults.',
      callout: 'Institutional officers sign operations securely within existing company hardware networks.'
    },
    steps: [
      { title: 'Configure HSM Hook', desc: 'Secure custom key modules with protocol adapters.' },
      { title: 'Direct Deposit', desc: 'Funds settle inside Concrete isolated vaults via compliance pipes.' },
      { title: 'Automated Accounting', desc: 'Push detailed, gas-free audits to enterprise software platforms.' },
      { title: 'Safe Release', desc: 'Redeem yields straight back to regulated bank custody boards.' }
    ],
    benefits: [
      'Zero hot wallet or key exposure risk',
      'Compliant regulatory transaction tracking',
      'Direct secure HSM command triggers',
      'Institutional portfolio performance tools'
    ],
    example: {
      userAction: 'Asset manager issues treasury deployment command',
      protocolAction: 'Hardware key signs secure script, assets route to vault directly',
      result: 'Capital yields 8.5% with zero transfer out of safety perimeters',
      outcome: 'Corporate auditors pull complete, clean reports in seconds'
    },
    notes: {
      warning: 'Regulatory compliance limits anonymous address interactions.',
      info: 'Integrations undergo continuous auditing by leading security firms.',
      bestPractice: 'Schedule automated daily ledger logs to synchronize corporate records.'
    },
    summaryPoints: [
      'Traditional funds can capture yields without hot wallet risks.',
      'Hardware security modules manage signing states.',
      'Complete accounting compliance is preserved automatically.'
    ],
    quiz: {
      question: 'What barrier is resolved by the Custody Connect framework?',
      options: [
        'The slow speed of traditional credit card processors',
        'Exposing institutional private keys on unsafe browser software',
        'The lack of high-resolution graphic interfaces',
        'Bypassing sovereign state regulatory laws'
      ],
      answerIndex: 1,
      explanation: 'Custody Connect allows licensed HSMs to sign and run yield maneuvers programmatically without transferring raw key control.'
    }
  },
  {
    id: 'xp-system',
    title: 'XP System',
    category: 'Community',
    difficulty: 'Beginner',
    readingTime: '2 min',
    overview: 'Learn how experience points reward positive studies and ecosystem consistency.',
    objectives: [
      'Master XP accumulation tracks',
      'Understand daily check-in mechanics',
      'Complete learning milestones',
      'Redeem achievements for profile badges'
    ],
    coreConcept: {
      title: 'Ecosystem Contribution Indexing',
      description: 'The XP framework measures your knowledge and contributions to build a verifiable trust score in the community.',
      callout: 'Bot-spamming triggers a swift global point decay penalty automatically.'
    },
    steps: [
      { title: 'Daily Check-In', desc: 'Log on to the study center to collect base progress points.' },
      { title: 'Complete Modules', desc: 'Finish lessons and pass knowledge checks to expand XP balances.' },
      { title: 'Engage and Assist', desc: 'Answer technical threads in discord community chats.' },
      { title: 'Unlock Badges', desc: 'Trade cumulative stats for premium credential multipliers.' }
    ],
    benefits: [
      'Verifiable Web3 educational records',
      'Rank multiplier boosts',
      'Priority beta code testers access',
      'Increased community governance power'
    ],
    example: {
      userAction: 'Logs in, reads Chapter 9, and completes verification',
      protocolAction: 'Stamps cumulative XP database immediately',
      result: 'User unlocks Navigator milestone targets',
      outcome: 'Multipliers boost following progress speeds'
    },
    notes: {
      warning: 'Rushing through quizzes too fast will trigger security filters.',
      info: 'Your cumulative points are anchored on local browser databases.',
      bestPractice: 'Log in daily to maintain active consecutive check-in streaks.'
    },
    summaryPoints: [
      'XP represents active educational progress.',
      'Consecutive study streaks activate major multipliers.',
      'Earned ranks unlock special privileges.'
    ],
    quiz: {
      question: 'Which action awards XP elements inside the study center?',
      options: [
        'Spamming identical questions across public community boards',
        'Reading chapters and answering interactive evaluation quizzes',
        'Purchasing profile ratings from external companies',
        'Attempting to hack into decentralized oracle pipelines'
      ],
      answerIndex: 1,
      explanation: 'XP is reserved for genuine educational study, correct quiz responses, and consistent daily participation.'
    }
  },
  {
    id: 'reputation-progression',
    title: 'Reputation & Progression',
    category: 'Community',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Discover our five progressive tier roles and learn how to secure community standing.',
    objectives: [
      'Map the five primary milestone levels',
      'Identify requirements for Navigator status',
      'Earn prestigious Lucky 17 profile tags',
      'Unlock premium Access circles'
    ],
    coreConcept: {
      title: 'Milestone Level Progression',
      description: 'Your community rank represents your level of verified protocol knowledge and standing among peers.',
      callout: 'Access status is an exclusive honor unlocked via community nominations.'
    },
    steps: [
      { title: 'Level 5 (Newbie)', desc: 'Claim first milestone: unlock fundamental chapters.' },
      { title: 'Level 10 (Navigator)', desc: 'Demonstrate deep knowledge to help onboard new users.' },
      { title: 'Level 17 & 25 (Expert)', desc: 'Provide regular deep analysis of market rates and mechanisms.' },
      { title: 'Governance Tiers', desc: 'Gain Access roles on peer recommendations.' }
    ],
    benefits: [
      'Special Discord profile color highlights',
      'Direct interaction with core development researchers',
      'Bags award multipliers on accomplishments',
      'Voting weights in governance forums'
    ],
    example: {
      userAction: 'Reaches active Level 17 in verified community rankings',
      protocolAction: 'Syncs profile with the local milestone contract',
      result: 'Ecosystem releases 250 Bags allocation immediately',
      outcome: 'User status upgrades to prestigious Lucky 17 role'
    },
    notes: {
      warning: 'Violating community guidelines results in immediate tier demotion.',
      info: 'Levels are parsed using actual chat and study metrics.',
      bestPractice: 'Write helpful guide summaries on community forums to earn organic support.'
    },
    summaryPoints: [
      'Five structural roles accommodate your level of experience.',
      'Navigator and Lucky 17 milestones are fully automated.',
      'Elite governance circles require peer-to-peer consensus votes.'
    ],
    quiz: {
      question: 'Which of the following is the highest tier in our reputation network?',
      options: [
         'Level 5 Newbie',
         'Level 10 Vault Navigator',
         'Elite Access Tier',
         'Level 25 Grindooor'
      ],
      answerIndex: 2,
      explanation: 'Access Tier represents the highest tier, awarded through governance consensus for outstanding contributions.'
    }
  },
  {
    id: 'contributions',
    title: 'Contributions',
    category: 'Community',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Build high-fidelity articles, write explainers, or create open-source developer adapters.',
    objectives: [
      'Draft outstanding editorial outlines',
      'Review structural validation rules',
      'Submit guides for rigorous moderator audit',
      'Earn premium token allocations'
    ],
    coreConcept: {
      title: 'Knowledge Base Expansion',
      description: 'Educational articles help demystify the protocol, driving adoption and earning you significant rewards.',
      callout: 'Plagiarized drafts are immediately flagged and result in campaign bans.'
    },
    steps: [
      { title: 'Concept Formulation', desc: 'Select an authorized theme (e.g. Yield Vaults, Custody Connect).' },
      { title: 'Editorial Drafting', desc: 'Write clear, accessible details with clean structural diagrams.' },
      { title: 'Community Review', desc: 'Submit drafts for extensive moderator and pool checks.' },
      { title: 'Receive Allocation', desc: 'Approved items earn 400 Bags and gain placement in our library.' }
    ],
    benefits: [
      'Visible standing in the official doc layout',
      'Substantial Bags token distributions',
      'Direct progression XP boosts',
      'Professional resume enrichment'
    ],
    example: {
      userAction: 'Submits a master guide explaining ctAsset tax efficiency',
      protocolAction: 'Moderator panel inspects originality and technical metrics',
      result: 'The article passes with high peer marks after 3 days',
      outcome: 'Contributor receives 400 Bags and is welcomed to Access forums'
    },
    notes: {
      warning: 'Low-effort or AI-slopped content is rejected automatically.',
      info: 'The technical review board processes articles within 3-4 days.',
      bestPractice: 'Include real transaction examples and basic calculations to secure approval.'
    },
    summaryPoints: [
      'Weekly summaries drive essential educational metrics.',
      'Plagiarism checks are strict and fully transparent.',
      'Fleshed-out articles receive high XP and token rewards.'
    ],
    quiz: {
      question: 'How do you successfully secure the 400 Bags allocation for writing guides?',
      options: [
        'By copy-pasting Wikipedia summaries relating to banking',
        'By drafting and submitting original, high-quality, peer-reviewed educational articles',
        'By messaging every core developer of the protocol repeatedly',
        'By publishing guides on external unauthorized gambling sites'
      ],
      answerIndex: 1,
      explanation: 'Rewards are reserved for highly detailed, original, vetted guides that expand the global documentation library.'
    }
  },
  {
    id: 'defi-basics',
    title: 'DeFi Basics',
    category: 'DeFi Academy',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Explore the foundations of Decentralized Finance (DeFi) and peer-to-peer money networks.',
    objectives: [
      'Define non-custodial asset ownership',
      'Compare modern DeFi with centralized bank systems',
      'Verify trustless transactions on public explorers',
      'Connect Web3 wallet setups'
    ],
    coreConcept: {
      title: 'Middleman-Free Financial Ledger',
      description: 'DeFi replaces traditional banks with smart contracts deployed on decentralized blockchain networks.',
      callout: 'All financial activities are fully public, transparent, and auditable.'
    },
    steps: [
      { title: 'Launch Wallet', desc: 'Establish non-custodial tools like MetaMask or Rabby.' },
      { title: 'Secure Backup', desc: 'Securely write down your offline recovery seeds.' },
      { title: 'Receive Tokens', desc: 'Acquire stablecoins to prepare for yield allocation.' },
      { title: 'DeFi Interactive', desc: 'Authorize smart contracts to deploy assets.' }
    ],
    benefits: [
      '24/7 financial network availability',
      'Global, permissionless access',
      'No central point of failure risk',
      'Substantially reduced transfer margins'
    ],
    example: {
      userAction: 'Transfers capital globally without bank approvals',
      protocolAction: 'Block ledger updates and validates transfer in seconds',
      result: 'Tokens settle in target wallet without foreign exchange fees',
      outcome: 'A clear cryptographic transaction receipt is logged publicly'
    },
    notes: {
      warning: 'Losing your seed phrase means losing your funds permanently.',
      info: 'No central entity can reverse transactions or reset your password.',
      bestPractice: 'Practice with small stablecoin transfers before handling large balances.'
    },
    summaryPoints: [
      'DeFi provides financial sovereignty to everyone.',
      'Trustless code replaces intermediate banking institutions.',
      'Users maintain complete ownership of their digital keys.'
    ],
    quiz: {
      question: 'What is the function of a non-custodial wallet seed phrase?',
      options: [
        'It identifies your name in bank registers',
        'It serves as the master key to recover your assets independently of any company',
        'It is an advertisement link displayed on block websites',
        'It is a variable used solely to verify transaction speeds'
      ],
      answerIndex: 1,
      explanation: 'Your seed phrase is the key to recovery; keep it completely offline because whoever holds it controls the assets.'
    }
  },
  {
    id: 'liquidity-pools',
    title: 'Liquidity & Pools',
    category: 'DeFi Academy',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Understand how Automated Market Makers (AMMs) use liquidity reserves instead of traditional order books.',
    objectives: [
      'Calculate pool price balance formulas',
      'Deposit tokens to earn swap fees',
      'Monitor impermanent loss hazards',
      'Manage LP token derivatives'
    ],
    coreConcept: {
      title: 'Automated Token Exchange Reserves',
      description: 'Liquidity pools replace human market makers by using mathematically balanced reserves of token pairs.',
      callout: 'Suppliers earn a pro-rata share of all trade fees processed by the pool.'
    },
    steps: [
      { title: 'Pair Preparation', desc: 'Gather equal values of token pairs (e.g., USDC and ETH).' },
      { title: 'Supply Vault', desc: 'Send assets to pool contracts to earn fee certificates.' },
      { title: 'Capture Trade Fees', desc: 'Earn swap fee dividends with every block.' },
      { title: 'Unstake Tokens', desc: 'Burn LP shares to reclaim your assets.' }
    ],
    benefits: [
      'Constant transaction liquidity access',
      'Competitive yields for suppliers',
      'Transparent on-chain execution',
      'Interoperable with other DeFi vaults'
    ],
    example: {
      userAction: 'Supplies equal values of USDC and ETH to an AMM',
      protocolAction: 'Generates trade fee rewards on all swap routes',
      result: 'The user accumulates continuous fee dividends',
      outcome: 'Reclaims underlying assets with accumulated trade interest'
    },
    notes: {
      warning: 'Impermanent loss can occur if token price ratios shift dramatically.',
      info: 'AMMs use the Constant Product formula: x * y = k.',
      bestPractice: 'Select stable asset pairs (e.g., USDC/USDT) to avoid price divergence risks.'
    },
    summaryPoints: [
      'Liquidity pools enable decentralized token swaps.',
      'Trading fees reward suppliers pro-rata.',
      'Price divergence can cause impermanent loss.'
    ],
    quiz: {
      question: 'Which formula governs price balancing in standard liquidity pools?',
      options: [
        'Multi-sig authentication commands',
        'The Constant Product formula (x * y = k)',
        'Traditional stock index valuations',
        'The global bank prime rate index'
      ],
      answerIndex: 1,
      explanation: 'The classic Constant Product formula keeps token asset pools mathematically balanced as users trade.'
    }
  },
  {
    id: 'yield-apy',
    title: 'Yield & APY',
    category: 'DeFi Academy',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Learn how interest compounds in DeFi and how to accurately compare rate structures.',
    objectives: [
      'Contrast basic APR with compounded APY',
      'Calculate compound returns on vault shares',
      'Understand how money markets establish rates',
      'Manage gas drawdowns on manual rebalances'
    ],
    coreConcept: {
      title: 'Exponential Compounding Returns',
      description: 'APY factors compounding into yield calculations, dramatically improving returns over static APR structures.',
      callout: 'Extremely high yields typically reflect major protocol risks.'
    },
    steps: [
      { title: 'Identify Base Rate', desc: 'Scan the base APR without the effect of compounding.' },
      { title: 'Evaluate Frequency', desc: 'Identify how often yield reinvests (daily, or block-by-block).' },
      { title: 'Reinvest Yields', desc: 'Add earnings back to the principal to form compounds.' },
      { title: 'Measure Retained APY', desc: 'Subtract transaction gas costs to calculate true net yield.' }
    ],
    benefits: [
      'Accelerated compound growth schedules',
      'Accurate yield comparisons',
      'Fully automated vault compounding',
      'Maximum capital efficiency'
    ],
    example: {
      userAction: 'Allocates stablecoins to a daily compounding vault',
      protocolAction: 'Auto-reinvests yield programmatically',
      result: 'A 12% APR scales to a true 12.75% APY over time',
      outcome: 'User maximizes capital growth with zero manual overhead'
    },
    notes: {
      warning: 'Yield metrics shift dynamically as new capital enters pools.',
      info: 'Concrete automatically bundles compounding transactions to save gas.',
      bestPractice: 'Evaluate yield sustainability before chasing high short-term APY rates.'
    },
    summaryPoints: [
      'APY includes compounding interest yields.',
      'Manual compounding is expensive due to gas fees.',
      'Automated vaults compile and compound assets efficiently.'
    ],
    quiz: {
      question: 'What is the primary difference between APR and APY?',
      options: [
        'APR is for traditional banks, and APY is for cryptocurrency platforms',
        'APY includes the effects of compounding interest over the year',
        'APR can never be applied to stablecoin assets',
        'They are different naming conventions for the exact same calculation'
      ],
      answerIndex: 1,
      explanation: 'APY accurately accounts for interest compounding over time, reflecting higher real gains than static APR.'
    }
  },
  {
    id: 'lending-collateral',
    title: 'Lending & Collateral',
    category: 'DeFi Academy',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Explore the mechanics of over-collateralized lending and how smart contracts manage credit lines under strict mathematical guardrails.',
    objectives: [
      'Analyze over-collateralized debt lines',
      'Track Loan-to-Value factors',
      'Monitor health metrics in real time',
      'Review automated liquidation processes'
    ],
    coreConcept: {
      title: 'Trustless Credit Networks',
      description: 'DeFi uses over-collateralization instead of traditional credit scores, protecting lenders from borrower defaults.',
      callout: 'Maintaining a high health factor is essential to protect your collateral.'
    },
    steps: [
      { title: 'Supply Collateral', desc: 'Lock secure digital assets in the lending contract.' },
      { title: 'Evaluate Capacity', desc: 'Calculate your maximum safe borrow limit.' },
      { title: 'Draw Credit Line', desc: 'Receive liquid stablecoins in your wallet.' },
      { title: 'Repay with Interest', desc: 'Return the borrowed assets to release collateral.' }
    ],
    benefits: [
      'Immediate liquidity access',
      'No intrusive personal credit checks',
      'Collateral earns yield while locked',
      'Avoid tax liability events'
    ],
    example: {
      userAction: 'Deposits $2,000 in ETH and borrows $1,000 in USDC',
      protocolAction: 'Locks the ETH reserves and monitors collateral ratios',
      result: 'The user accesses liquidity while maintaining ETH upside',
      outcome: 'Repays the loan later to retrieve the ETH collateral intact'
    },
    notes: {
      warning: 'If your collateral value drops below safety limits, the contract will liquidate your assets.',
      info: 'Interest rates fluctuate based on pool utilization percentages.',
      bestPractice: 'Maintain a safe collateral buffer to protect your borrowed positions.'
    },
    summaryPoints: [
      'Over-collateralization ensures protocol safety.',
      'Credit lines are governed entirely by smart contracts.',
      'Liquidation risks can be managed with healthy safety buffers.'
    ],
    quiz: {
      question: 'Why do decentralized lending protocols require over-collateralization?',
      options: [
        'To increase transaction speeds on slow networks',
        'To protect lenders from default risks since audits are fully anonymous',
        'To collect data for traditional credit bureaus',
        'To store reserves on hard disks'
      ],
      answerIndex: 1,
      explanation: 'Over-collateralization ensures that lenders can always recover capital if borrowers default or asset prices drop.'
    }
  },
  {
    id: 'staking-restaking',
    title: 'Staking & Restaking',
    category: 'DeFi Academy',
    difficulty: 'Advanced',
    readingTime: '3 min',
    overview: 'Unpack blockchain Proof-of-Stake consensus and learn how restaking leverages primary security layers for extra yield.',
    objectives: [
      'Learn Proof-of-Stake validator operations',
      'Distinguish liquid staking from native staking',
      'Trace restaking protocols like EigenLayer',
      'Analyze slashing penalty risks'
    ],
    coreConcept: {
      title: 'Cryptographic Security Allocations',
      description: 'Staking locks capital to secure blockchains. Restaking extends this secure foundation to protect additional validation services.',
      callout: 'While restaking amplifies yield, it introduces layered smart contract risks.'
    },
    steps: [
      { title: 'Deposit Native Assets', desc: 'Lock tokens with certified consensus validators.' },
      { title: 'Earn Staking Rewards', desc: 'Collect base network inflation rewards.' },
      { title: 'Utilize Liquid Derivatives', desc: 'Acquire tradeable stAssets representing your stake.' },
      { title: 'Deploy to Restaking', desc: 'Re-delegate assets to secure secondary services.' }
    ],
    benefits: [
      'Earn native validator yields',
      'Validate ledger transactions directly',
      'Dual compound return layers',
      'Deep liquid composability'
    ],
    example: {
      userAction: 'Stakes ETH and delegates stETH to EigenLayer security',
      protocolAction: 'Verifies block nodes and distributes dual validation rewards',
      result: 'The user earns both base staking and restaking APYs',
      outcome: 'Captures maximum security-based yields on assets'
    },
    notes: {
      warning: 'Validator downtime or bad behavior can trigger slashing penalties.',
      info: 'Staking can require lock-up periods during network unstaking phases.',
      bestPractice: 'Select validators with excellent uptime histories to minimize slashing risks.'
    },
    summaryPoints: [
      'Staking secures decentralized consensus.',
      'Liquid derivatives keep assets transferable.',
      'Restaking leverages security for layered yields.'
    ],
    quiz: {
      question: 'What is the function of liquid delegation in Proof-of-Stake systems?',
      options: [
        'It converts tokens to traditional fiat currencies',
        'It issues tradeable receipt tokens so assets remain usable while earning rewards',
        'It speeds up validator client computer servers',
        'It hides validation keys from state registries'
      ],
      answerIndex: 1,
      explanation: 'Liquid staking represents deposit shares with liquid tokens (e.g., stETH), keeping your capital exit-friendly.'
    }
  },
  {
    id: 'risk-management',
    title: 'Risk Management',
    category: 'DeFi Academy',
    difficulty: 'Advanced',
    readingTime: '4 min',
    overview: 'Master risk-management fundamentals to protect capital and navigate volatile money markets.',
    objectives: [
      'Verify external contract audit reports',
      'Diversify positions across multiple platforms',
      'Deploy defensive risk circuit breakers',
      'Recognize hidden dependency exploits'
    ],
    coreConcept: {
      title: 'Capital Preservation Principles',
      description: 'DeFi success relies on capital preservation. Managing risk is always more important than chasing extreme yields.',
      callout: 'An audit is a valuable checklist, but it does not guarantee 100% security.'
    },
    steps: [
      { title: 'Verify Audits', desc: 'Audit protocols for verified code reports.' },
      { title: 'Limit Allocations', desc: 'Avoid over-concentrating capital in newer systems.' },
      { title: 'Hedge Positions', desc: 'Utilize insurance vaults or custom hedges.' },
      { title: 'Monitor Ratios', desc: 'Track borrow ratios and health metrics closely.' }
    ],
    benefits: [
      'Highly stable portfolio returns',
      'Protection against severe hacks',
      'Peace of mind in market swings',
      'Sustainable compound trajectories'
    ],
    example: {
      userAction: 'Vets a protocol and splits capital across three vaults',
      protocolAction: 'Tracks diverse yields and maintains independent reserves',
      result: 'One external pool encounters issues, but portfolio remains safe',
      outcome: 'User preserves capital using disciplined risk practices'
    },
    notes: {
      warning: 'Avoid investing more capital than you can comfortably afford to lose.',
      info: 'Concrete conducts regular automated risk scans across all strategy adapters.',
      bestPractice: 'Treat extreme interest rates (above 30%) as a sign of high risk.'
    },
    summaryPoints: [
      'Capital preservation must always be your top priority.',
      'Diversify across multiple established smart contracts.',
      'Verify technical audits before depositing any capital.'
    ],
    quiz: {
      question: 'What is the most effective way to manage systemic risk in DeFi?',
      options: [
        'Concentrating all capital in the highest possible interest pool',
        'Verifying audits, monitoring health ratios, and diversifying across systems',
        'Relying entirely on popular opinions on social networks',
        'Ignoring warning indicators during volatile market swings'
      ],
      answerIndex: 1,
      explanation: 'Robust risk management combines technical security reviews, diversified deposits, and active ratio monitoring.'
    }
  },
  {
    id: 'future-of-defi',
    title: 'Future of DeFi',
    category: 'DeFi Academy',
    difficulty: 'Intermediate',
    readingTime: '3 min',
    overview: 'Explore the next era of institutional adoption, real-world asset tokenization, and intelligent abstract interfaces.',
    objectives: [
      'Examine real-world asset bridging',
      'Navigate cross-chain routing systems',
      'Define multi-chain yield optimization',
      'Trace regulatory adaptation layers'
    ],
    coreConcept: {
      title: 'Seamless Universal Finance',
      description: 'The future of finance unites traditional institutional custody channels with public, high-efficiency blockchain backends.',
      callout: 'Abstracted interfaces hide complex blockchain mechanics to welcome standard users.'
    },
    steps: [
      { title: 'Tokenize Assets', desc: 'Represent real-world assets securely on public chains.' },
      { title: 'Abastracted UI', desc: 'Simplify complex Web3 interactions with easy interfaces.' },
      { title: 'AI Yield Routing', desc: 'Optimize yield routing using advanced AI.' },
      { title: 'Institutional Flow', desc: 'Secure compliant routes using qualified custody engines.' }
    ],
    benefits: [
      'Massive global capital inflows',
      'Simplified, user-friendly experiences',
      'Unmatched transactional speeds',
      'Comprehensive financial regulatory compliance'
    ],
    example: {
      userAction: 'Institution deploys treasury straight to automated vaults',
      protocolAction: 'Tokenizes and routes reserves with instant audit validation',
      result: 'The corporation earns yields safely with pristine compliance logs',
      outcome: 'A new era of universal capital access is unlocked'
    },
    notes: {
      warning: 'Evolving regulatory frameworks will introduce new compliance requirements.',
      info: 'Real-World Assets (RWAs) bridge physical property directly to public chains.',
      bestPractice: 'Build skills with cross-chain-compatible systems today.'
    },
    summaryPoints: [
      'Traditional assets are migrating securely on-chain.',
      'Abstracted interfaces make Web3 fully accessible.',
      'Qualified custody connects compliance to public chains.'
    ],
    quiz: {
      question: 'Which trend is most vital for driving long-term institutional adoption of DeFi?',
      options: [
        'Higher short-term speculative asset price spikes',
        'Compliant, custody-friendly pipelines and robust risk protections',
        'Increasing the variety of alternative tokens',
        'Removing older smart contract transaction records'
      ],
      answerIndex: 1,
      explanation: 'Institutions require secure compliance, qualified custodians, and automated risk systems to participate safely.'
    }
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    category: 'FAQ',
    difficulty: 'Beginner',
    readingTime: '3 min',
    overview: 'Get instant answers to typical questions about security, ctAssets, rebalancing, and XP.',
    objectives: [
      'Solve typical operational problems',
      'Understand rebalancing cost splits',
      'Familiarize with security measures',
      'Verify community milestone levels'
    ],
    coreConcept: {
      title: 'Self-Service Knowledge Base',
      description: 'Find rapid, verified answers here before opening community support tickets.',
      callout: 'Never share private security keys with anyone claiming to be staff.'
    },
    steps: [
      { title: 'Search FAQ Index', desc: 'Quickly find answers to your questions.' },
      { title: 'Verify Details', desc: 'Learn why Concrete Earn is completely passive.' },
      { title: 'Review Backing', desc: 'Confirm ctAssets are backed 1:1 with reserves.' },
      { title: 'Contact Support', desc: 'Reach out to core researchers for extra help.' }
    ],
    benefits: [
      'Instant answers to common questions',
      'Avoid costly operational mistakes',
      'Clear, accessible answers',
      'Frictionless user learning'
    ],
    example: {
      userAction: 'Wants to double-check ctAsset tax metrics',
      protocolAction: 'FAQ displays a clear explanation of non-drip index growth',
      result: 'User gains immediate clarity without opening tickets',
      outcome: 'User continues learning with complete peace of mind'
    },
    notes: {
      warning: 'Double-check URLs to avoid unsafe spoofing portals.',
      info: 'Our FAQ is updated weekly to match official upgrades.',
      bestPractice: 'Bookmark this portal for quick technical reference.'
    },
    summaryPoints: [
      'Keep your seed phrase offline and completely private.',
      'Concrete Earn manages all yield rotations automatically.',
      'Community rewards can be claimed directly once verified.'
    ],
    quiz: {
      question: 'What is the safest rule to follow when someone offers personal tech support?',
      options: [
        'Give them your recovery seed phrase immediately',
        'Never reveal private keys and verify credentials through verified portals',
        'Transfer experimental tokens to their address for testing',
        'Ignore all safety guidelines'
      ],
      answerIndex: 1,
      explanation: 'Genuine core staff members will never request your seed phrase or private keys under any circumstances.'
    }
  }
];

export const LESSON_THEMES: Record<string, { emoji: string; color: string; badge: string; rewards: string; videoTitle: string; videoDuration: string; galleryImage: string; docUrl: string }> = {
  'welcome': {
    emoji: '🌱',
    color: 'emerald',
    badge: 'Novice Pioneer',
    rewards: '100 XP + "Concrete Early Access" Alpha Badge + 5 CTR Tokens',
    videoTitle: 'Welcome to Concrete Protocol: The Capital Rebalancer',
    videoDuration: '3:15',
    galleryImage: 'Ecosystem Architecture Overview & Automated Routing Schematics',
    docUrl: 'https://docs.concrete.xyz/onboarding'
  },
  'what-is-concrete': {
    emoji: '🧱',
    color: 'blue',
    badge: 'Protocol Analyst',
    rewards: '150 XP + "System Core Auditor" Hologram Token + 10 CTR Tokens',
    videoTitle: 'Understanding Fluid Liquidity Rebalancing Loops',
    videoDuration: '4:20',
    galleryImage: 'Vault Capital Pooling & Automated Matrix Layer Diagram',
    docUrl: 'https://docs.concrete.xyz/architecture/pooling'
  },
  'problems-solved': {
    emoji: '🩹',
    color: 'rose',
    badge: 'Defense Architect',
    rewards: '150 XP + "Liquidation Safeguard" Master Badge',
    videoTitle: 'Solving Capital Underutilization & Liquidation Cascades on EVM',
    videoDuration: '5:10',
    galleryImage: 'Comparing Fragile Standalone Staking vs Concrete Automated Protection',
    docUrl: 'https://docs.concrete.xyz/risk/liquidation'
  },
  'core-architecture': {
    emoji: '⚙️',
    color: 'stone',
    badge: 'Vault Eng',
    rewards: '200 XP + "Smart Execution Specialist" Rare NFT',
    videoTitle: 'A Deep Dive into ctAssets, Oracles & Smart Vault Adapters',
    videoDuration: '6:45',
    galleryImage: 'Multi-Protocol Adaptive Smart Execution & Router Framework Map',
    docUrl: 'https://docs.concrete.xyz/engine/adapters'
  },
  'concrete-earn': {
    emoji: '💰',
    color: 'amber',
    badge: 'Yield Specialist',
    rewards: '250 XP + "Alpha Farmer" Bronze Badge + 15 CTR Tokens',
    videoTitle: 'Maximizing Capital Efficiency via Multi-Vault Compound Pools',
    videoDuration: '5:30',
    galleryImage: 'Concrete Earn APY Compounding Curves & Performance Allocation Graph',
    docUrl: 'https://docs.concrete.xyz/products/earn'
  },
  'understanding-ctassets': {
    emoji: '🪙',
    color: 'yellow',
    badge: 'Asset Custodian',
    rewards: '200 XP + "Derivative Minting Engineer" Badge',
    videoTitle: 'ctAssets: Dynamic Liquid-Wrap Tokens with Autocompound Rates',
    videoDuration: '4:55',
    galleryImage: 'ctAsset Mint/Burn Mechanics & Dynamic Peg Multiplier System Matrix',
    docUrl: 'https://docs.concrete.xyz/products/ctassets'
  },
  'concrete-borrow': {
    emoji: '🏦',
    color: 'teal',
    badge: 'Credit Officer',
    rewards: '250 XP + "Leverage Guardian" Silver Crest + 20 CTR Tokens',
    videoTitle: 'Safely Accessing Low-Interest Collateralized Debt via Concrete',
    videoDuration: '7:15',
    galleryImage: 'Borrow Margin Limits & Live Liquidation Threshold Safety Meter Map',
    docUrl: 'https://docs.concrete.xyz/products/borrow'
  },
  'custody-connect': {
    emoji: '🔒',
    color: 'sky',
    badge: 'Security Warden',
    rewards: '200 XP + "Multi-Sig Keyholder" Platinum Crest',
    videoTitle: 'Hardware Security Modules & Institutional Castles for ctAssets',
    videoDuration: '5:12',
    galleryImage: 'Multi-Sig Ledger Threshold Flow & Secure Custodian Bridge Architecture',
    docUrl: 'https://docs.concrete.xyz/security/custody'
  },
  'xp-system': {
    emoji: '💎',
    color: 'purple',
    badge: 'XP Collector',
    rewards: '150 XP + "Concrete Academic Veteran" Medal',
    videoTitle: 'The Math behind Loyalty Multipliers & On-Chain XP Verification',
    videoDuration: '3:40',
    galleryImage: 'Frictionless XP Multiplier Ladder & Milestone Progression Pipeline',
    docUrl: 'https://docs.concrete.xyz/academy/xp'
  },
  'reputation-progression': {
    emoji: '👑',
    color: 'indigo',
    badge: 'Guild Scholar',
    rewards: '200 XP + "Ambassador of Concrete" Guild Seal',
    videoTitle: 'Scaling the Reputation Ladder: From Apprentice to DeFi Sage',
    videoDuration: '4:15',
    galleryImage: 'Role Assignment Logic & Reputation-linked Interest Rebates Grid',
    docUrl: 'https://docs.concrete.xyz/guild/reputation'
  },
  'contributions': {
    emoji: '🏛️',
    color: 'emerald',
    badge: 'Gov Senator',
    rewards: '250 XP + "Concrete Delegate" Voting Key + 30 CTR Tokens',
    videoTitle: 'How to Formulate, Submit & Vote on Concrete Improvement Proposals',
    videoDuration: '6:10',
    galleryImage: 'Snapshot Multi-Sig Execution Chain & On-Chain Governance Voting Weight',
    docUrl: 'https://docs.concrete.xyz/governance/proposals'
  },
  'defi-basics': {
    emoji: '🎓',
    color: 'violet',
    badge: 'DeFi Alumnus',
    rewards: '150 XP + "Financial Sovereignty" Graduate Diploma',
    videoTitle: 'What is DeFi? Non-Custodial Wallets & Blockchain Basics',
    videoDuration: '5:45',
    galleryImage: 'Aave, Morpho, Uniswap Liquidity Router & Smart Contract Network Blueprint',
    docUrl: 'https://docs.concrete.xyz/defi/intro'
  },
  'liquidity-pools': {
    emoji: '🌊',
    color: 'sky',
    badge: 'Liquidity Chef',
    rewards: '200 XP + "Automated Market Maker" Rare Badge',
    videoTitle: 'AMM Mechanics: Constant Product Formulas & Liquid Spreads',
    videoDuration: '4:50',
    galleryImage: 'Impermanent Loss Calculation Curves & Dual-token LP Pricing Vector',
    docUrl: 'https://docs.concrete.xyz/defi/liquid'
  },
  'yield-apy': {
    emoji: '📈',
    color: 'emerald',
    badge: 'Harvest King',
    rewards: '200 XP + "Infinite Compounding" Secret Badge + 10 CTR Tokens',
    videoTitle: 'Solving the APY vs APR Equation: Mechanics of Daily Reinvestment',
    videoDuration: '5:15',
    galleryImage: 'Logarithmic Reward Compounding Lines & Gas-Adjusted Vault Net Return',
    docUrl: 'https://docs.concrete.xyz/defi/yield'
  },
  'lending-collateral': {
    emoji: '⚖️',
    color: 'orange',
    badge: 'Collateral Officer',
    rewards: '220 XP + "Liquidity Safeguard Marshall" Badge',
    videoTitle: 'Collateral Ratios, Bad Debt, and Over-Collateralized Lending Markets',
    videoDuration: '6:25',
    galleryImage: 'Lending Market Debt Liquidation Buffer & Undercollateralization Engine',
    docUrl: 'https://docs.concrete.xyz/defi/lending'
  },
  'staking-restaking': {
    emoji: '🥩',
    color: 'red',
    badge: 'Validator Knight',
    rewards: '250 XP + "EigenLayer Restaking Strategist" Medal',
    videoTitle: 'Staking PoS, Liquid Staking (LST), and Restaking Mechanics (AVSs)',
    videoDuration: '7:40',
    galleryImage: 'Ethereum Beacon Validator Bond & Multi-Protocol Restaking Operator Map',
    docUrl: 'https://docs.concrete.xyz/defi/staking'
  },
  'risk-management': {
    emoji: '🛡️',
    color: 'blue',
    badge: 'Risk Officer',
    rewards: '300 XP + "DeFi Safety Marshal" Shield + 40 CTR Tokens',
    videoTitle: 'Auditing Smart Contracts, Oracle Manipulation & MEV Attack Vectors',
    videoDuration: '8:15',
    galleryImage: 'Oracle Arbitrage Shield & Imperfect Slippage Protection Logic Schematic',
    docUrl: 'https://docs.concrete.xyz/defi/risk'
  },
  'future-of-defi': {
    emoji: '🚀',
    color: 'purple',
    badge: 'DeFi Futurist',
    rewards: '350 XP + "Concrete Time Traveler" Super Rare Badge + 50 CTR Tokens',
    videoTitle: 'The Convergence of Artificial Intelligence & Modular Liquidity Layers',
    videoDuration: '7:10',
    galleryImage: 'Multi-Agent Automated Capital Routing & Cross-Chain Superfluid Ledger',
    docUrl: 'https://docs.concrete.xyz/defi/future'
  },
  'faq': {
    emoji: '❓',
    color: 'zinc',
    badge: 'Concrete Helper',
    rewards: '100 XP + "Concrete Knowledge Keeper" Badge',
    videoTitle: 'Frequently Asked Questions & General Troubleshooting of Smart Vaults',
    videoDuration: '4:30',
    galleryImage: 'FAQ Resolution Engine & System Status Matrix Interface',
    docUrl: 'https://docs.concrete.xyz/faq'
  }
};

export default function DocHub({ searchQuery }: DocHubProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('welcome');
  const [activeTab, setActiveTab] = useState<number>(0);
  const [copiedState, setCopiedState] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);
  
  // Interactive walkthrough state
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(25);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    'Getting Started': true,
    'Protocol Fundamentals': true,
    'Products': true,
    'Community': true,
    'DeFi Academy': true,
    'FAQ': true,
  });

  // Track lesson completions
  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('concrete_completed_chapters');
        return saved ? JSON.parse(saved) : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Interactive Notes State mapped to current lesson id
  const [userNotes, setUserNotes] = useState<Record<string, string>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('concrete_lesson_notes');
        return saved ? JSON.parse(saved) : {};
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Interactive Quiz evaluation state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizFeedback, setQuizFeedback] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('concrete_completed_chapters', JSON.stringify(completedTopics));
  }, [completedTopics]);

  useEffect(() => {
    localStorage.setItem('concrete_lesson_notes', JSON.stringify(userNotes));
  }, [userNotes]);

  // If active lesson switches, reset quiz evaluation state and reset tab index to Overview
  useEffect(() => {
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setQuizFeedback('');
    setActiveTab(0);
    
    // Smooth scroll the center content back to top
    const scrollElement = document.getElementById('center-content-scroll');
    if (scrollElement) {
      scrollElement.scrollTop = 0;
    }
  }, [selectedTopicId]);

  // Category map
  const categories = useMemo(() => {
    const list: Record<string, Lesson[]> = {
      'Getting Started': [],
      'Protocol Fundamentals': [],
      'Products': [],
      'Community': [],
      'DeFi Academy': [],
      'FAQ': []
    };
    LESSONS.forEach(lesson => {
      if (list[lesson.category]) {
        list[lesson.category].push(lesson);
      } else {
        list[lesson.category] = [lesson];
      }
    });
    return list;
  }, []);

  // Filter lessons based on main search bar
  const filteredLessons = useMemo(() => {
    if (!searchQuery.trim()) return LESSONS;
    const query = searchQuery.toLowerCase();
    return LESSONS.filter(
      lesson => 
        lesson.title.toLowerCase().includes(query) || 
        lesson.category.toLowerCase().includes(query) || 
        lesson.overview.toLowerCase().includes(query) ||
        lesson.coreConcept.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Activate category expansion if search yields matches
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const activeKeys: Record<string, boolean> = {};
      filteredLessons.forEach(l => {
        activeKeys[l.category] = true;
      });
      setOpenCategories(prev => ({ ...prev, ...activeKeys }));
    }
  }, [searchQuery, filteredLessons]);

  // Active lesson details calculations
  const { activeLesson, activeIndex, prevLesson, nextLesson } = useMemo(() => {
    const index = LESSONS.findIndex(l => l.id === selectedTopicId);
    const resolvedIndex = index !== -1 ? index : 0;
    return {
      activeLesson: LESSONS[resolvedIndex] || LESSONS[0],
      activeIndex: resolvedIndex,
      prevLesson: resolvedIndex > 0 ? LESSONS[resolvedIndex - 1] : null,
      nextLesson: resolvedIndex < LESSONS.length - 1 ? LESSONS[resolvedIndex + 1] : null
    };
  }, [selectedTopicId]);

  const theme = useMemo(() => {
    return LESSON_THEMES[activeLesson.id] || LESSON_THEMES['welcome'];
  }, [activeLesson.id]);

  // Global progress percentage calculation
  const progressPercent = useMemo(() => {
    if (LESSONS.length === 0) return 0;
    return Math.round((completedTopics.length / LESSONS.length) * 100);
  }, [completedTopics]);

  const handleMarkCompletedAndContinue = () => {
    if (!completedTopics.includes(activeLesson.id)) {
      setCompletedTopics(prev => [...prev, activeLesson.id]);
    }
    if (nextLesson) {
      setSelectedTopicId(nextLesson.id);
      scrollToGuidesHeader();
    }
  };

  const toggleSingleCompletion = (lessonId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedTopics(prev => 
      prev.includes(lessonId) ? prev.filter(id => id !== lessonId) : [...prev, lessonId]
    );
  };

  const scrollToGuidesHeader = () => {
    const element = document.getElementById('guides');
    if (element) {
      const headerOffset = 80;
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  const toggleCategory = (catName: string) => {
    setOpenCategories(prev => ({ ...prev, [catName]: !prev[catName] }));
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setUserNotes(prev => ({ ...prev, [activeLesson.id]: e.target.value }));
  };

  // Submit quiz answer
  const handleSubmitQuiz = () => {
    if (selectedQuizOption === null) return;
    setQuizSubmitted(true);
    const isCorrect = selectedQuizOption === activeLesson.quiz.answerIndex;
    if (isCorrect) {
      setQuizFeedback(`✓ Correct! ${activeLesson.quiz.explanation}`);
      if (!completedTopics.includes(activeLesson.id)) {
        setCompletedTopics(prev => [...prev, activeLesson.id]);
      }
    } else {
      setQuizFeedback(`✗ Incorrect. Let's try again! Hint: ${activeLesson.quiz.options[activeLesson.quiz.answerIndex]} is the right choice.`);
    }
  };

  // Switch tabs based on Table of Contents clicks
  const handleTocClick = (anchorId: string) => {
    const map: Record<string, number> = {
      'section-header': 0,
      'section-core-concept': 1,
      'section-visual': 2,
      'section-steps': 2,
      'section-example': 3,
      'section-benefits': 4,
      'section-notes': 4,
      'section-summary': 0,
      'section-quiz': 5,
    };
    const targetTab = map[anchorId] ?? 0;
    setActiveTab(targetTab);
    
    // Reset scroll of inner content container
    const scrollElement = document.getElementById('center-content-scroll');
    if (scrollElement) {
      scrollElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="guides" className="relative overflow-hidden py-16 sm:py-24 bg-[#F5F5F5] dark:bg-[#111111] border-t border-neutral-300 dark:border-neutral-800 px-4 sm:px-8 transition-colors duration-300">
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Editorial Heading */}
        <div className="border-b border-neutral-300 dark:border-neutral-800 pb-12 mb-16 text-left">
          <span className="font-sans text-xs tracking-[0.25em] text-neutral-500 uppercase block mb-3 font-medium">
            CURRICULUM NODE / ACADEMIC CAMPAIGN
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-black dark:text-white leading-none">
            The Educational Archive
          </h2>
          <p className="font-sans text-neutral-600 dark:text-neutral-400 mt-6 max-w-3xl text-sm leading-relaxed sm:text-base font-light">
            In pursuit of pure clarity. A curated, architectural collection of blockchain asset systems, automated rebalancing math, and decentralized yield indexes, articulated through structured pages.
          </p>
        </div>

        {/* Minimal Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* COLUMN 1: MINIMAL INDEX (4 / 12) */}
          <div className="lg:col-span-4 bg-transparent text-left space-y-12">
            <div>
              <span className="font-sans text-[10px] tracking-[0.2em] font-bold text-neutral-400 dark:text-neutral-500 uppercase block mb-6">
                ARCHIVE DIRECTORY
              </span>
              
              {/* Category-based structural index tree */}
              <div className="space-y-6">
                {(Object.entries(categories) as [string, Lesson[]][]).map(([catName, list]) => {
                  const matchedInCat = list.filter(l => filteredLessons.some(fl => fl.id === l.id));
                  if (matchedInCat.length === 0) return null;

                  const isOpen = openCategories[catName];
                  
                  return (
                    <div key={catName} className="space-y-3">
                      <button 
                        onClick={() => toggleCategory(catName)}
                        className="w-full flex items-center justify-between font-display text-xs tracking-wider text-black dark:text-white hover:text-neutral-600 dark:hover:text-neutral-300 border-b border-neutral-200 dark:border-neutral-800 pb-2 cursor-pointer text-left"
                      >
                        <span className="uppercase text-[11px] font-bold tracking-widest">{catName}</span>
                        <span className="font-mono text-[9px] text-neutral-400">({list.length})</span>
                      </button>

                      {isOpen && (
                        <div className="space-y-2.5 pl-2 pt-1">
                          {matchedInCat.map((lesson) => {
                            const globalIdx = LESSONS.findIndex(l => l.id === lesson.id);
                            const isActive = selectedTopicId === lesson.id;
                            const isCompleted = completedTopics.includes(lesson.id);

                            return (
                              <button
                                key={lesson.id}
                                onClick={() => setSelectedTopicId(lesson.id)}
                                className={`w-full group flex items-start justify-between text-left transition-all ${
                                  isActive 
                                    ? 'text-black dark:text-white font-medium' 
                                    : 'text-neutral-500 hover:text-black dark:hover:text-white font-light'
                                }`}
                              >
                                <span className="font-sans text-xs tracking-tight truncate max-w-[260px] flex items-center gap-2">
                                  <span className="text-neutral-300 group-hover:text-black transition-colors font-mono text-[10px]">
                                    {String(globalIdx + 1).padStart(2, '0')}.
                                  </span>
                                  <span className={isActive ? 'underline decoration-1 underline-offset-4' : ''}>
                                    {lesson.title}
                                  </span>
                                </span>

                                <span className="shrink-0 flex items-center pt-0.5">
                                  {isCompleted ? (
                                    <span className="font-mono text-[9px] text-black dark:text-white uppercase tracking-wider">✓ Done</span>
                                  ) : (
                                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Campaign Bottom Metadata Box */}
            <div className="pt-8 border-t border-neutral-300 dark:border-neutral-800 space-y-4">
              <span className="font-sans text-[10px] tracking-[0.2em] font-medium text-neutral-400 dark:text-neutral-500 uppercase block">
                COMPLETION MATRIX
              </span>
              <div className="font-sans text-xs text-neutral-600 dark:text-neutral-400 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-light">Academic Standing</span>
                  <span className="font-mono text-black dark:text-white">{progressPercent}% complete</span>
                </div>
                <div className="w-full h-[1px] bg-neutral-300 dark:bg-neutral-800" />
                <div className="flex justify-between items-center">
                  <span className="font-light">Lessons Studied</span>
                  <span className="font-mono text-black dark:text-white">{completedTopics.length} of {LESSONS.length}</span>
                </div>
              </div>
              <button 
                onClick={() => { setCompletedTopics([]); setSelectedTopicId('welcome'); }}
                className="w-full py-2 border border-neutral-300 dark:border-neutral-800 text-black dark:text-white font-mono text-[10px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer font-bold uppercase tracking-wider"
              >
                Reset Archive Progress
              </button>
            </div>
          </div>

          {/* COLUMN 2: EDITORIAL SHEET (8 / 12) */}
          <div className="lg:col-span-8 bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 p-6 sm:p-12 text-left flex flex-col justify-between transition-colors duration-300">
            
            <div className="space-y-8">
              
              {/* Category Breadcrumb */}
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-4">
                <span className="font-sans text-[10px] tracking-[0.25em] text-neutral-400 uppercase font-bold">
                  {activeLesson.category} // VOL. {String(activeIndex + 1).padStart(2, '0')}
                </span>
                
                {/* Completed Checklist Toggle */}
                <button
                  onClick={(e) => toggleSingleCompletion(activeLesson.id, e)}
                  className="font-sans text-[10px] uppercase tracking-widest font-bold text-black dark:text-white hover:opacity-75 transition-opacity flex items-center gap-1.5 cursor-pointer"
                >
                  {completedTopics.includes(activeLesson.id) ? (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-black dark:bg-white" />
                      COMPLETED CHAPTER
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-neutral-400">
                      <span className="w-2 h-2 rounded-full border border-neutral-300 dark:border-neutral-700" />
                      MARK AS READ
                    </span>
                  )}
                </button>
              </div>

              {/* Huge Editorial Page Title */}
              <div className="space-y-4">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-black dark:text-white leading-tight">
                  {activeLesson.title}
                </h1>
                <div className="flex items-center gap-4 font-sans text-[11px] text-neutral-400 tracking-wider">
                  <span>LEVEL {activeLesson.difficulty.toUpperCase()}</span>
                  <span>[ ESTIMATED READ {activeLesson.readingTime.toUpperCase()} ]</span>
                </div>
              </div>

              {/* Minimal Clean Horizontal Tabs */}
              <div className="flex items-center gap-6 overflow-x-auto border-b border-neutral-200 dark:border-neutral-800 pb-3 -mx-2 px-2 scrollbar-none">
                {[
                  { id: 0, label: 'Overview' },
                  { id: 1, label: 'Concepts' },
                  { id: 2, label: 'Benefits' },
                  { id: 3, label: 'Examples' },
                  { id: 4, label: 'Notes' },
                  { id: 5, label: 'Summary' }
                ].map((t) => {
                  const isActive = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`text-[11px] font-sans tracking-[0.2em] uppercase transition-all pb-1 cursor-pointer whitespace-nowrap ${
                        isActive 
                          ? 'text-black dark:text-white border-b-2 border-black dark:border-white font-bold' 
                          : 'text-neutral-400 hover:text-black dark:hover:text-white font-light'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Sub-section tab dynamic rendering */}
              <div className="pt-4 min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="space-y-8"
                  >
                    
                    {/* OVERVIEW SECTION */}
                    {activeTab === 0 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            UNDERSTANDING THE CONCEPT
                          </span>
                          <p className="font-sans text-lg sm:text-xl font-light text-black dark:text-neutral-100 leading-relaxed text-left">
                            {activeLesson.overview}
                          </p>
                        </div>

                        {/* Fine decorative line dividers */}
                        <div className="w-full h-[1px] bg-neutral-200 dark:bg-neutral-800" />

                        {/* Supporting Editorial Block */}
                        <div className="space-y-4">
                          <h4 className="font-display text-lg font-light text-neutral-500 uppercase tracking-widest">
                            Primary Directives
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {activeLesson.objectives.map((obj, idx) => (
                              <div key={idx} className="font-sans text-xs tracking-wide text-neutral-700 dark:text-neutral-300 font-light border-l border-neutral-300 dark:border-neutral-800 pl-4 py-1">
                                {obj}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* CONCEPTS SECTION */}
                    {activeTab === 1 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            WHY IT MATTERS
                          </span>
                          <h3 className="font-display text-2xl lg:text-3xl font-light text-black dark:text-white mb-4">
                            {activeLesson.coreConcept.title}
                          </h3>
                          <p className="font-sans text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                            {activeLesson.coreConcept.description}
                          </p>
                        </div>

                        {/* Clean Supporting Image */}
                        <div className="relative overflow-hidden rounded-[12px] border border-neutral-200 dark:border-neutral-800 aspect-video w-full bg-neutral-100 group">
                          <img
                            src={`${EDITORIAL_IMAGES[activeLesson.id] || 'https://images.unsplash.com/photo-1497366216548-37526070297c'}?auto=format&fit=crop&q=80&w=800`}
                            alt="Structural Concept Illustration"
                            className="w-full h-full object-cover grayscale contrast-125 saturate-0 brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Extra editorial details */}
                        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-6">
                          <p className="font-display text-sm italic text-neutral-400 font-light">
                            * Core Statement: {activeLesson.coreConcept.callout}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* BENEFITS SECTION */}
                    {activeTab === 2 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            KEY BENEFITS & OUTCOMES
                          </span>
                          <div className="space-y-6">
                            {activeLesson.benefits.map((benefit, idx) => (
                              <div key={idx} className="border-b border-neutral-200 dark:border-neutral-800 pb-6 flex items-start gap-4">
                                <span className="font-mono text-xs text-neutral-400 pt-0.5">({String(idx + 1).padStart(2, '0')})</span>
                                <div className="space-y-1">
                                  <p className="font-sans text-sm text-black dark:text-neutral-200 leading-relaxed font-light">
                                    • {benefit}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* EXAMPLES SECTION */}
                    {activeTab === 3 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            REAL WORLD EXAMPLE
                          </span>
                        </div>

                        {/* Image on top */}
                        <div className="relative overflow-hidden rounded-[12px] border border-neutral-200 dark:border-neutral-800 aspect-[21/9] w-full bg-neutral-100 group">
                          <img
                            src={`${EDITORIAL_IMAGES[activeLesson.id] || 'https://images.unsplash.com/photo-1557200134-90327ee9fafa'}?auto=format&fit=crop&q=80&w=1200`}
                            alt="Campaign Abstract Asset"
                            className="w-full h-full object-cover grayscale contrast-125 saturate-0 brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Explanation below */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans text-neutral-700 dark:text-neutral-300">
                          <div className="space-y-2 border-l border-neutral-300 dark:border-neutral-800 pl-4 py-1">
                            <span className="tracking-widest uppercase font-bold text-[10px] text-neutral-400 block">THE STUDY PROCESS</span>
                            <p className="font-light leading-relaxed">{activeLesson.example.userAction}</p>
                          </div>
                          <div className="space-y-2 border-l border-neutral-300 dark:border-neutral-800 pl-4 py-1">
                            <span className="tracking-widest uppercase font-bold text-[10px] text-neutral-400 block">SYSTEM CONSTRUCT</span>
                            <p className="font-light leading-relaxed">{activeLesson.example.protocolAction}</p>
                          </div>
                          <div className="space-y-2 border-l border-neutral-300 dark:border-neutral-800 pl-4 py-1">
                            <span className="tracking-widest uppercase font-bold text-[10px] text-neutral-400 block">OBSERVABLE RESULT</span>
                            <p className="font-light leading-relaxed">{activeLesson.example.result}</p>
                          </div>
                          <div className="space-y-2 border-l border-neutral-300 dark:border-neutral-800 pl-4 py-1">
                            <span className="tracking-widest uppercase font-bold text-[10px] text-neutral-400 block">SYSTEM UTILITY</span>
                            <p className="font-light leading-relaxed">{activeLesson.example.outcome}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* NOTES SECTION */}
                    {activeTab === 4 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            IMPORTANT NOTES
                          </span>
                        </div>

                        {/* Minimal cards layout with clean spacing */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          
                          <div className="border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between min-h-[140px]">
                            <span className="font-sans text-[9px] tracking-widest font-bold text-neutral-400 block mb-2">CAUTION / WARNING</span>
                            <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                              {activeLesson.notes.warning}
                            </p>
                          </div>

                          <div className="border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between min-h-[140px]">
                            <span className="font-sans text-[9px] tracking-widest font-bold text-neutral-400 block mb-2">ADDITIONAL DETAILS</span>
                            <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                              {activeLesson.notes.info}
                            </p>
                          </div>

                          <div className="border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between min-h-[140px]">
                            <span className="font-sans text-[9px] tracking-widest font-bold text-neutral-400 block mb-2">RECOMMENDATION</span>
                            <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                              {activeLesson.notes.bestPractice}
                            </p>
                          </div>

                        </div>
                      </div>
                    )}

                    {/* SUMMARY SECTION */}
                    {activeTab === 5 && (
                      <div className="space-y-8">
                        <div>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-neutral-400 uppercase block mb-4">
                            ───────────────────────────────<br />
                            KEY TAKEAWAYS
                          </span>
                        </div>

                        {/* Highlighted summary quote */}
                        <div className="py-8 italic border-y border-neutral-200 dark:border-neutral-800 text-left">
                          <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-relaxed text-black dark:text-white font-light">
                            "{activeLesson.summaryPoints[0] || 'Clear, systematic learning builds lasting blockchain insight.'}"
                          </p>
                          <span className="font-sans text-[9px] tracking-widest text-neutral-400 uppercase mt-4 block">
                            — COMPENDIUM SUMMARY / CHAPTER {activeIndex + 1}
                          </span>
                        </div>

                        <div className="space-y-4">
                          <span className="font-sans text-[9px] tracking-widest text-neutral-400 uppercase block">CORE CRITERIA METRICS</span>
                          <ul className="space-y-2">
                            {activeLesson.summaryPoints.slice(1).map((point, idx) => (
                              <li key={idx} className="font-sans text-xs text-neutral-600 dark:text-neutral-400 font-light flex items-start gap-2">
                                <span className="pt-0.5">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Back and Forth arrows */}
              <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8 mt-12 flex items-center justify-between">
                {prevLesson ? (
                  <button
                    onClick={() => { setSelectedTopicId(prevLesson.id); }}
                    className="font-sans text-[10px] tracking-widest uppercase text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                  >
                    &larr; Prev Archive
                  </button>
                ) : (
                  <div />
                )}

                {nextLesson ? (
                  <button
                    onClick={handleMarkCompletedAndContinue}
                    className="font-sans text-[10px] tracking-widest uppercase text-black dark:text-white hover:text-neutral-500 transition-colors cursor-pointer flex items-center gap-2 font-bold"
                  >
                    Read & Continue &rarr;
                  </button>
                ) : (
                  <span className="font-sans text-[10px] tracking-widest uppercase text-neutral-400">ARCHIVE COMPLETE</span>
                )}
              </div>

            </div>

            {/* Campaign Signature */}
            <div className="border-t border-neutral-100 dark:border-neutral-900 pt-6 mt-16 flex flex-col sm:flex-row gap-4 items-center justify-between text-neutral-400">
              <span className="font-mono text-[8px] tracking-wider uppercase">
                THE CONCRETE LEARNING ARCHIVE // EST. 2026 // PARIS CAMPAIGN INSPIRED
              </span>
              <button
                onClick={() => handleCopy(activeLesson.overview + '\n' + activeLesson.coreConcept.description)}
                className="font-mono text-[8px] tracking-wider uppercase text-neutral-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
              >
                {copiedState ? '✓ Fragment Copied' : '⎘ Copy Text Fragment'}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

// Visual dynamic adapter cards depending on the Lesson ID
function LessonVisualizer({ lessonId }: { lessonId: string }) {
  switch (lessonId) {
    case 'welcome':
      return (
        <div className="w-full flex items-center justify-around gap-2 px-2 bg-white rounded-sm p-4 border border-[#E7E5E4]">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold text-xs">1</div>
            <span className="text-[9px] text-[#78716C] mt-1 font-bold">Onboard</span>
          </div>
          <div className="h-0.5 w-10 bg-gradient-to-r from-[#7C3AED] to-indigo-500" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs">2</div>
            <span className="text-[9px] text-[#78716C] mt-1 font-bold">Study</span>
          </div>
          <div className="h-0.5 w-10 bg-gradient-to-r from-indigo-500 to-emerald-500" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">3</div>
            <span className="text-[9px] text-[#78716C] mt-1 font-bold">Claim</span>
          </div>
        </div>
      );
    case 'what-is-concrete':
      return (
        <div className="w-full flex flex-col items-center gap-3 px-2 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="flex items-center gap-4">
            <div className="px-3 py-1.5 bg-gray-50 border border-[#E7E5E4] rounded-xs text-[10px] font-bold">DEPOSIT USDC</div>
            <div className="text-stone-400">➔</div>
            <div className="px-3 py-2 bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 rounded-xs text-[10px] font-bold">CONCRETE POOL</div>
            <div className="text-stone-400">➔</div>
            <div className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xs text-[10px] font-bold">MINT ctUSDC</div>
          </div>
          <div className="text-[10px] text-[#A8A29E] font-medium leading-normal p-1 select-none">
            Assets yield optimization routes to Aave/Compound programmatically under unified gas weights.
          </div>
        </div>
      );
    case 'problems-solved':
      return (
        <div className="w-full grid grid-cols-2 gap-4 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="p-3 border border-red-100 rounded-sm bg-red-50 text-left">
            <span className="font-bold text-red-700 text-[10px] block uppercase">MANUAL TRADING (TRADITIONAL)</span>
            <div className="text-[9px] text-red-600 space-y-1 mt-1 font-semibold leading-normal">
              <p>🗙 High individual Gas</p>
              <p>🗙 Sleep liquidation crash</p>
              <p>🗙 Isolated vault keys</p>
            </div>
          </div>
          <div className="p-3 border border-emerald-100 rounded-sm bg-emerald-50 text-left">
            <span className="font-bold text-emerald-700 text-[10px] block uppercase">CONCRETE PROTOCOL</span>
            <div className="text-[9px] text-emerald-600 space-y-1 mt-1 font-semibold leading-normal">
              <p>✓ Shared block Gas</p>
              <p>✓ Active Repay Sentinel</p>
              <p>✓ Secure HSM integrations</p>
            </div>
          </div>
        </div>
      );
    case 'core-architecture':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="p-2 border border-[#E7E5E4] bg-stone-50 rounded-xs text-center text-[10px] font-bold uppercase text-stone-700">USER WALLET INFRASTRUCTURE</div>
          <div className="text-[#A8A29E] text-center text-[9px]">⬍ secure crypt signs</div>
          <div className="p-2 border border-[#7C3AED] bg-[#7C3AED]/5 rounded-xs text-center text-[10px] font-bold uppercase text-[#7C3AED]">STORAGE SECURED STORAGE VAULT</div>
          <div className="text-[#A8A29E] text-center text-[9px]">⬍ decoupled interface adapters</div>
          <div className="p-2 border border-blue-400 bg-blue-50 rounded-xs text-center text-[10px] font-bold uppercase text-blue-700">EXTERNAL MARKETS APY INTEGRATORS</div>
        </div>
      );
    case 'concrete-earn':
      return (
        <div className="w-full space-y-3 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-slate-50 border rounded-xs text-[10px] text-slate-700 font-bold">ctUSDC<span className="block text-[#7C3AED] font-black text-xs font-mono mt-1">9.2%</span></div>
            <div className="p-2 bg-slate-50 border rounded-xs text-[10px] text-slate-700 font-bold">ctUSDT<span className="block text-[#7C3AED] font-black text-xs font-mono mt-1">8.7%</span></div>
            <div className="p-2 bg-slate-50 border rounded-xs text-[10px] text-slate-700 font-bold">ctETH<span className="block text-[#7C3AED] font-black text-xs font-mono mt-1">5.4%</span></div>
          </div>
          <span className="text-[9px] text-[#A8A29E] font-medium leading-normal text-center block select-none">
            Aggregated liquidity yields are added to the vault multiplier, raising individual share values daily.
          </span>
        </div>
      );
    case 'understanding-ctassets':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="flex justify-between items-center text-[9px] font-bold">
            <span className="text-gray-500">DAY 01</span>
            <span className="text-gray-500">DAY 30</span>
            <span className="text-gray-500">DAY 90</span>
          </div>
          <div className="h-2 bg-gray-50 border rounded-full relative overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-500" style={{ width: '100%' }} />
          </div>
          <div className="flex justify-between items-center text-[10px] font-black text-stone-700">
            <span>1.00 USDC</span>
            <span>1.08 USDC</span>
            <span>1.15 USDC</span>
          </div>
        </div>
      );
    case 'concrete-borrow':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-left">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-stone-700">LOAN VALUE RATIO (LTV)</span>
            <span className="text-[#7C3AED] font-bold">50% LTV</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-xs relative overflow-hidden flex">
            <div className="bg-emerald-500 h-full border-r" style={{ width: '60%' }} />
            <div className="bg-amber-400 h-full" style={{ width: '20%' }} />
            <div className="bg-red-500 h-full" style={{ width: '20%' }} />
          </div>
          <div className="flex justify-between text-[9px] font-bold uppercase text-stone-500">
            <span>Safe zone</span>
            <span className="text-amber-600">Sentinel Buffer</span>
            <span className="text-red-600">Liquidation</span>
          </div>
        </div>
      );
    case 'custody-connect':
      return (
        <div className="w-full flex items-center justify-between gap-2 px-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-center">
          <div className="p-2 border rounded-xs bg-slate-50 text-[10px] font-bold">SECURE COLD HARDBOX</div>
          <div className="text-[#A8A29E]">➔</div>
          <div className="p-2 border bg-emerald-50 border-emerald-200 text-[#065F46] rounded-xs text-[10px] font-bold">SECURE HSM PROXY</div>
          <div className="text-[#A8A29E]">➔</div>
          <div className="p-2 border rounded-xs bg-slate-50 text-[10px] font-bold">CONCRETE STORAGE</div>
        </div>
      );
    case 'xp-system':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-left font-mono">
          <div className="flex justify-between text-[9px] font-bold uppercase text-stone-500">
            <span>Daily streak: 5 Days</span>
            <span className="text-[#7C3AED] font-bold">Multiplier 1.5x</span>
          </div>
          <div className="p-2 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-xs text-xs font-black text-[#7C3AED] text-center">
            🎯 CONTINUOUS WORK REWARDED
          </div>
        </div>
      );
    case 'reputation-progression':
      return (
        <div className="w-full flex flex-wrap justify-center gap-1.5 bg-white p-3 border border-[#E7E5E4] rounded-sm text-[9px] font-bold">
          <span className="px-1.5 py-0.5 bg-gray-100 rounded-sm">Lvl 5 Newbie</span>
          <span className="px-1.5 py-0.5 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-sm">Lvl 10 Navigator</span>
          <span className="px-1.5 py-0.5 bg-purple-50 border border-purple-200 text-purple-700 rounded-sm">Lvl 17 Lucky 17</span>
          <span className="px-1.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-sm">Lvl 30 Access</span>
        </div>
      );
    case 'contributions':
      return (
        <div className="w-full flex justify-around items-center bg-white p-4 border border-[#E7E5E4] rounded-sm text-[9px] font-bold">
          <div className="text-stone-700">Write Outline</div>
          <div className="text-stone-400">➔</div>
          <div className="text-[#7C3AED]">Technical Check</div>
          <div className="text-stone-400">➔</div>
          <div className="text-stone-700">Release Library</div>
        </div>
      );
    case 'defi-basics':
      return (
        <div className="w-full grid grid-cols-2 gap-3 bg-white p-4 border border-[#E7E5E4] rounded-sm text-[10px]">
          <div className="p-2.5 border rounded-xs bg-slate-50">
            <span className="font-extrabold text-[#7C3AED] block uppercase mb-1">DECENTRALIZED WORK</span>
            <p className="text-[9px] text-[#78716C]">Self-sovereign code, 100% public smart controls, 24/7 money lanes</p>
          </div>
          <div className="p-2.5 border rounded-xs bg-stone-50">
            <span className="font-extrabold text-stone-700 block uppercase mb-1">CENTRALIZED TRADITIONAL</span>
            <p className="text-[9px] text-[#78716C]">Bank managers approval steps, hidden accounting fees, weekend locks</p>
          </div>
        </div>
      );
    case 'liquidity-pools':
      return (
        <div className="w-full flex flex-col items-center gap-2 bg-white p-4 border border-[#E7E5E4] rounded-sm">
          <div className="flex items-center gap-4 text-center">
            <div className="p-2 border rounded-xs bg-slate-50"><span className="block text-[11px] font-black">50% USDC</span></div>
            <div className="text-stone-400 font-bold">+</div>
            <div className="p-2 border rounded-xs bg-slate-50"><span className="block text-[11px] font-black">50% ETH</span></div>
          </div>
          <div className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-sm uppercase tracking-wide">
            Swap Yield: 0.3% Trade Fee Distribution
          </div>
        </div>
      );
    case 'yield-apy':
      return (
        <div className="w-full grid grid-cols-2 gap-3 bg-white p-4 border border-[#E7E5E4] rounded-sm text-center">
          <div className="p-2 border rounded-xs bg-slate-50">
            <span className="text-[8px] text-[#78716C] block uppercase">SIMPLE APR (NO COMPOUNDING)</span>
            <span className="text-stone-700 font-black text-sm block mt-1 font-mono">10.00%</span>
          </div>
          <div className="p-2 border border-[#7C3AED]/20 bg-[#7C3AED]/5 rounded-xs">
            <span className="text-[8px] text-[#7C3AED] block uppercase font-bold">COMPOUND APY (DAILY VAULT)</span>
            <span className="text-[#7C3AED] font-black text-sm block mt-1 font-mono">10.51%</span>
          </div>
        </div>
      );
    case 'lending-collateral':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-center font-mono">
          <div className="flex justify-between text-[10px] font-bold text-stone-700">
            <span>STAKED COLLATERAL ($1500)</span>
            <span>DRAWN BORROW ($1000)</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden flex">
            <div className="bg-[#7C3AED] h-full" style={{ width: '66%' }} />
            <div className="bg-gray-200 h-full" style={{ width: '34%' }} />
          </div>
          <span className="text-[9px] text-amber-600 font-bold uppercase tracking-wider block">
            OVER-COLLATERALIZED PROTECTION RATIO: 150% LTV MATCH
          </span>
        </div>
      );
    case 'staking-restaking':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-center">
          <div className="p-2 border rounded-xs bg-slate-50 text-[10px] font-bold uppercase text-slate-700">
            BASE BLOCKCHAIN CONSENSUS STAKING (1x Yield)
          </div>
          <div className="text-[#A8A29E] text-[10px]">⬎ secondary security validation</div>
          <div className="p-2 border border-emerald-300 bg-emerald-50 rounded-xs text-[10px] font-bold uppercase text-emerald-800">
            EIGENLAYER DUAL RESTAKING PLATFORM SERVICES (2x Layered Yield)
          </div>
        </div>
      );
    case 'risk-management':
      return (
        <div className="w-full flex items-center justify-center gap-3 bg-white p-4 border border-[#E7E5E4] rounded-sm text-[10px] font-sans font-bold">
          <div className="px-3 py-1.5 bg-slate-100 border rounded-xs text-stone-700">1. Security Audits</div>
          <div className="text-[#A8A29E]">➔</div>
          <div className="px-3 py-1.5 bg-slate-100 border rounded-xs text-stone-700">2. Asset Splits</div>
          <div className="text-[#A8A29E]">➔</div>
          <div className="px-3 py-1.5 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-xs">3. Safe Capital</div>
        </div>
      );
    case 'future-of-defi':
      return (
        <div className="w-full space-y-2 bg-white p-4 border border-[#E7E5E4] rounded-sm text-center font-mono">
          <div className="p-2 border rounded-xs bg-purple-50 border-purple-200 text-[#7C3AED] text-[10px] font-bold">
            TRADITIONAL BANKS REAL-WORLD ASSETS (RWAS)
          </div>
          <div className="text-stone-300 text-[10px]">➔ dynamic abstract bridges ➔</div>
          <div className="p-2 border rounded-xs bg-stone-50 text-[10px] font-bold">
            PUBLIC ON-CHAIN YIELD LIQUIDITY NETWORKS
          </div>
        </div>
      );
    case 'faq':
    default:
      return (
        <div className="w-full bg-white p-4 border border-[#E7E5E4] rounded-sm text-left">
          <span className="font-bold text-[#7C3AED] text-[10px] block uppercase">TECHNICAL QUESTIONS INDEX</span>
          <div className="text-[10px] text-stone-600 mt-1 font-semibold space-y-1">
            <p>Q: Will I retain keys? ➔ A: Yes, 100% non-custodial custody.</p>
            <p>Q: Where does the interest come? ➔ A: Standard borrow premiums.</p>
          </div>
        </div>
      );
  }
}
