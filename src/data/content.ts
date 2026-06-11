import { DocTopic, FAQItem, DefiProblem, ProductDetail, CommunityRole, ArticleGuideline } from '../types';

export const DEFI_PROBLEMS: DefiProblem[] = [
  {
    id: 'complexity',
    title: 'DeFi Complexity',
    description: 'Traditional DeFi requires users to manually execute staking operations, monitor borrow ratios, and manage multiple complex smart contracts across fragmented yield platforms.',
    solution: 'Concrete automates yield discovery and asset alignment, letting depositors gain high capital efficiency inside a single unified, secure vault layer.',
    iconName: 'Cpu'
  },
  {
    id: 'risk',
    title: 'Liquidation & Loss',
    description: 'Borrowers encounter sudden market drawdowns. Without constant 24/7 position monitoring, margin ratios collapse, causing immediate liquidations and devastating principal loss.',
    solution: 'Concrete pools algorithmic automation with proactive collateral protection, shielding borrowers from sudden liquidation thresholds automatically.',
    iconName: 'ShieldAlert'
  },
  {
    id: 'fragmentation',
    title: 'Custody Isolation',
    description: 'Institutions face high compliance barriers. Moving capital out of established regulated custody platforms into standard dApps produces operational friction and security risks.',
    solution: 'Custody Connect lets institutional asset manager keys interact safely with decentralized yield vaults while keeping raw keys under custodian control.',
    iconName: 'KeyRound'
  }
];

export const PRODUCTS: ProductDetail[] = [
  {
    id: 'concrete-earn',
    name: 'Concrete Earn',
    shortDesc: 'Automated high-efficiency yield vaults.',
    longDesc: 'Concrete Earn is the protocol’s premier yield-generation solution. It distributes deposited capital algorithmically across curated lending markets, money pool protocols, and market-making strategies to secure top-tier risk-adjusted rates.',
    benefits: [
      'Continuous 24/7 yield discovery and optimization',
      'Automated strategy switching with minimum gas overhead',
      'Unified risk assessment per integrated protocol',
      'Profits compound directly into vault assets'
    ],
    visualType: 'earn'
  },
  {
    id: 'concrete-borrow',
    name: 'Concrete Borrow',
    shortDesc: 'Advanced capital efficiency with safety.',
    longDesc: 'Our borrowing channel provides next-generation liquidity utilities while preserving security. Integrated smart tracking systems watch your collateral ratios in real time to prevent sudden cascade events.',
    benefits: [
      'Automated margin adjustment safeguards',
      'Flexible liquidity lines against diverse collateral types',
      'Lower interest rates powered by back-channel yield offsets',
      'Immediate borrow-limit updates matching market trends'
    ],
    visualType: 'borrow'
  },
  {
    id: 'custody-connect',
    name: 'Custody Connect',
    shortDesc: 'Institutional yield bridging for custodians.',
    longDesc: 'Created specifically for assets held under custodian frameworks, Custody Connect eliminates the need to expose raw institution keys on-chain. It establishes clean API-driven and smart contract hooks to generate yields securely under established custody protocols.',
    benefits: [
      'No raw asset custody transfers out of qualified environments',
      'Direct-to-vault settlement without manual bridge gaps',
      'Compliant transaction routing meeting regulatory guidelines',
      'Comprehensive auditing and multi-sig key integration'
    ],
    visualType: 'custody'
  },
  {
    id: 'ctassets',
    name: 'ctAssets',
    shortDesc: 'Yield-bearing proof-of-deposit token shares.',
    longDesc: 'When you deposit assets into Concrete Earn, you receive ctAssets. These tokens serve as your direct share of the pooled assets. Instead of dripping rewards dynamically as separate volatile tokens, yield accrues straight into the ctAsset exchange multiplier.',
    benefits: [
      'Simple, streamlined accounting for taxes and tracking',
      'Continuous linear asset value appreciation',
      '100% liquid and transferable within supported decentralized channels',
      'Redeemable back to primary assets instantly'
    ],
    visualType: 'ctassets'
  }
];

export const COMMUNITY_ROLES: CommunityRole[] = [
  {
    level: 5,
    roleName: 'Newbie',
    bagsReward: 50,
    type: 'level',
    description: 'The entry milestone. You have made your first steps and joined key introductory channels.',
    requirements: [
      'Achieve Level 5 in community activities',
      'Participate in initial onboarding discussions',
      'Learn basic protocol rules'
    ]
  },
  {
    level: 10,
    roleName: 'Vault Navigator',
    bagsReward: 150,
    type: 'level',
    description: 'You understand the basics of automated strategies and help onboard other newcomers.',
    requirements: [
      'Achieve Level 10 in community chat discussions',
      'Consistent daily presence for multiple days',
      'Support other members in Q&A channels'
    ]
  },
  {
    level: 17,
    roleName: 'Lucky 17',
    bagsReward: 250,
    type: 'level',
    description: 'A prestigious tier representing highly active and consistent ecosystem contributors.',
    requirements: [
      'Achieve Level 17 in community metrics',
      'Submit feedback on protocol learning documentation',
      'Express clear understanding of ctAssets and vaults'
    ]
  },
  {
    level: 25,
    roleName: 'Grindooor',
    bagsReward: 1000,
    type: 'level',
    description: 'A true veteran of the community, demonstrating unwavering consistency and high quality participation.',
    requirements: [
      'Achieve Level 25 in community progression',
      'Publish high-value feedback or support articles',
      'High level of helpful engagement with peers'
    ]
  },
  {
    level: 30, // Represented as access tier
    roleName: 'Access Tier',
    bagsReward: 2000,
    type: 'access',
    description: 'An exceptionally respected, hand-selected role chosen for high quality community service.',
    requirements: [
      'Earn natural nominations from current Access members',
      'Consistently assist new users and coordinate discussions',
      'Actively build informative threads and explainers on social platforms'
    ]
  }
];

export const ARTICLE_GUIDELINES: ArticleGuideline[] = [
  {
    step: 1,
    title: 'Research & Structure',
    description: 'Select an authorized theme (e.g. Yield Optimization, Capital Protection, or Custody Connect). Draft a clean outline dividing your thoughts into clear sections.',
    tips: ['Read our core whitepaper chapters first', 'Focus on explaining abstract concepts with simple analogies', 'Structure into introduction, core mechanics, and final summary']
  },
  {
    step: 2,
    title: 'Draft with Editorial Quality',
    description: 'Write elegant, readable content without heavy acronyms or marketing buzzwords. Explain exactly how the underlying security or automation logic executes.',
    tips: ['Explain ctAsset value expansion cycles clearly', 'Avoid speculative talk, price forecasts, or financial suggestions', 'Draft in a warm, helpful, and educational persona']
  },
  {
    step: 3,
    title: 'Submit for Community Peer Review',
    description: 'Submit your finished draft through our official submission channel. Community moderators and product research teams review content within 3-4 days.',
    tips: ['Submit via clean Google Docs or Markdown format', 'Support feedback adjustments if requested by technical reviewers', 'Approved submissions receive 400 Bags immediately']
  }
];

export const DOC_TOPICS: DocTopic[] = [
  {
    id: 'welcome',
    title: 'Welcome to Concrete',
    category: 'Getting Started',
    iconName: 'Compass',
    content: `### Welcome to the On-Chain Yield Revolution

Welcome to the **Concrete Protocol** community. If you are new here, your primary goal should be understanding how our ecosystem operates and building structured, consistent engagement from day one. Many users rush into farming incentives without understanding the technical infrastructure. Taking a few minutes to master the basics will optimize your long-term experience.

#### Your Initial Onboarding Path:
*   **Step 1:** Thoroughly inspect standard protocol announcements to stay aligned with updates.
*   **Step 2:** Deeply review our digital **Guides & Resources** to understand active vaults.
*   **Step 3:** Establish your educational profile and track your community level metrics.
*   **Step 4:** Execute your structured learning activities daily to build reliable habits.
*   **Step 5:** Leverage your unique educational referral code when introducing peers.

#### Crucial New Member Best Practices:
1.  **Consistency Over Volume:** Focus on providing detailed, qualitative questions rather than quick, low-effort replies.
2.  **Quality Engagement Outperforms Spam:** Our review systems prioritize clean, informative interactions.
3.  **Active Peer Assistance:** Members who answer technical user questions on Discord are recognized and tagged for fast-track progression.
4.  **Continuous Updates:** Join weekly community events, tech AMAs, and product explainer briefs.`
  },
  {
    id: 'intro-protocol',
    title: 'What is Concrete Protocol?',
    category: 'About the Protocol',
    iconName: 'BookOpen',
    content: `### Demystifying On-Chain Asset Management

Decentralized Finance (DeFi) has unlocked unprecedented, accessible opportunities to gather yield and borrow productive assets on-chain. However, the ecosystem remains severely fragmented. Monitoring diverse collateral ratios, converting tokens back and forth, and maintaining security across multiple unvetted platforms can quickly become overwhelming.

**Concrete Protocol** exists to bridge this structural gap. By uniting capital-protection vaults, algorithmic rebalancing, and robust custodial plumbing, Concrete removes the manual labor of decentralized finance.

#### The Strategic Architecture:
*   **Automated Optimization:** Assets placed in vaults undergo real-time algorithmic positioning across premier lending portals and risk-diversified pools.
*   **Liquid Shares (ctAssets):** Your capital stays liquid via interest-bearing receipt tokens that grow in backing index value as rewards accrue.
*   **Institutional Frameworks:** Safe, programmatic pipelines allow traditional capital custodians to deploy assets into yield vaults without key exposure.`
  },
  {
    id: 'defi-problems',
    title: 'The Problems Concrete Solves',
    category: 'About the Protocol',
    iconName: 'ShieldAlert',
    content: `### Addressing Structural Cracks in Current DeFi

To grasp Concrete’s value proposition, we must dissect the multi-layered problems that plague current capital markets:

#### 1. Fragmented Management
Modern yield markets change at erratic speeds. For standard users to maintain optimum yields, they are forced to spend constant hours paying transactional fees (gas) manually shifting assets from one lending market to another as APRs swing. This is both expensive and operationally exhausting.

#### 2. Hidden Liquidation Traps
Borrowing against digital assets is incredibly capital efficient, yet highly hazardous. Sudden market downswings trigger lightning-fast liquidation systems. Because standard users cannot watch positions 24/7, they lose their principal to high penalties.

#### 3. Compliance and Custodian Gaps
Large, institutional wealth partners sit on massive capital lines. However, compliance standards strictly forbid them from moving private assets out of highly-secure custody vaults directly into unknown, web-based digital wallets.

#### How Concrete Resolves These Friction Points:
Concrete acts as an intelligent intermediary. It automatically manages yield paths, guards borrowing health via liquidation buffers, and hooks directly into off-chain multi-sig legal custody engines.`
  },
  {
    id: 'concrete-earn-guide',
    title: 'Concrete Earn & Vault Guides',
    category: 'Products',
    iconName: 'DollarSign',
    content: `### Smart Vault Operations: Concrete Earn

**Concrete Earn** serves as the primary capital generator. It completely automates the process of identifying, screening, and entering high-rate yield pools in DeFi.

#### Algorithmic Rebalancing:
Instead of relying on rigid, single-protocol positions, a Concrete vault pools capital and deploys it dynamically across:
1.  Curated decentralized lending platforms (e.g. Aave, Compound)
2.  Top-tier automated market-making pools (AAMs)
3.  Algorithmic money markets and liquid restaking platforms

When a better risk-adjusted rate emerges on a secondary platform, the vault initiates a secure smart transaction to shift capital cleanly. This rebalancing is pooled for all depositors, which heavily offsets gas expenses.

#### Key Benefits of Earn:
*   **True Passive Income:** Sit back while professional automated strategies manage rebalancing.
*   **Advanced Diversification:** Capital is split prudently across diversified, heavily audited platforms.
*   **Performance-Based Modeling:** Protocol incentives are strictly aligned; fees are solely levied on generated profits rather than primary deposits.`
  },
  {
    id: 'ctassets-guide',
    title: 'Understanding ctAssets',
    category: 'Products',
    iconName: 'Coins',
    content: `### Under the Hood: Liquid ctAssets

Whenever you submit capital into a Concrete vault, you receive an equivalent value of receipt shares denominated as **ctAssets** (e.g. depositing USDC outputs ctUSDC).

#### The Principle of Index Value Growth:
Traditional crypto networks often distribute separate visual reward points or utility tokens that users must manually claim and convert. This produces complex tax events and constant transaction fees.

ctAssets function differently. They utilize an **accumulating exchange index method**:
*   As the underlying vaults capture yields, the total capital inside the pool expands.
*   Your ctAsset quantity remains stable, but **the underlying redemption multiplier rises**.
*   When you redeem ctAssets, they swap back to the primary asset at the new, higher multiplier index, extracting your cumulative interest.

#### Example Multiplier Cycle:
*   **Day 1:** 1 ctAsset swaps for exactly 1.00 USDC.
*   **Day 30:** Yield accumulates in the raw vault. 1 ctAsset now liquidates for 1.08 USDC.
*   **Day 90:** Continued optimization runs. 1 ctAsset redeems for 1.15 USDC.`
  },
  {
    id: 'concrete-borrow-guide',
    title: 'Concrete Borrow Guides',
    category: 'Products',
    iconName: 'Calculator',
    content: `### Efficient Capital Protection: Concrete Borrow

Decentralized borrowing lets investors maintain exposure to their primary assets while unlocking fast liquid capital. However, liquidation risks can be severe. **Concrete Borrow** introduces next-generation intelligence to safeguard your loans.

#### Safe Borrow Frameworks:
Our advanced risk engine maintains constant observation of on-chain asset values. If market volatility drops your collateral backing dangerously close to threshold lines, our automated safeguards perform several protective measures:
1.  **Yield Routing:** Instantly redirects earned vaults interest to pay down active borrowing balances.
2.  **Collateral Locking:** Locks supplementary safety assets dynamically to raise margin ratios.
3.  **Algorithmic De-Risking:** Gradually down-sizes a portion of the exposed position before a violent liquidation cascade occurs, heavily mitigating ruinous fee penalties.

This provides individuals and managers a professional-grade safety net, turning borrowing into a structured, predictable financial tool.`
  },
  {
    id: 'custody-connect-guide',
    title: 'Custody Connect Frameworks',
    category: 'Products',
    iconName: 'Compass',
    content: `### Institutional Grade Integration: Custody Connect

The largest pools of global capital cannot easily traverse current web-based interfaces. Security compliance demands that institutional treasury lines remain inside licensed, multi-signature custodial facilities (e.g. Fireblocks, Anchorage).

**Custody Connect** is Concrete Protocol's proprietary framework designed to allow secure yield generation without requiring custodians to initiate asset-movement exports into hot wallets.

#### Architectural Mechanics:
*   **Programmatic Delegated Hooks:** Secure, cryptographic authorization commands are signed within the custodian’s secure hardware security module (HSM).
*   **On-Chain Direct Settlements:** Capital moves directly into Concrete’s smart isolation vaults without passing through intermediate web browser extensions or single-sig hot wallets.
*   **Dynamic Treasury Reporting:** Real-time, gas-free audits feed directly back into standard corporate accounting software via our customized developer APIs.

Custody Connect successfully bridges compliant off-chain governance with the high-efficiency return structures of decentralized smart contracts.`
  },
  {
    id: 'community-progression',
    title: 'Roles, XP & Community Progression',
    category: 'Community & Contribution',
    iconName: 'Users',
    content: `### Progression, Badges and Roles in the Ecosystem

The Concrete Protocol community thrives on high-quality human participation, education, and mutual help. To reflect this, we have constructed a structured, multi-tier Progression Ladder featuring six primary community roles.

#### Milestone Leveling Tiers:
*   **Level 5 — Newbie (50 Bags):** Your initial step. Awarded once you familiarize yourself with basic documentation and participate in core Q&As.
*   **Level 10 — Vault Navigator (150 Bags):** Unlocked as you showcase deeper knowledge of ctAssets, actively assisting newer members.
*   **Level 17 — Lucky 17 (250 Bags):** A community checkpoint representing established knowledge, consistency, and active engagement.
*   **Level 25 — Grindooor (1000 Bags):** Standard for dedicated long-term experts who frequently share technical analyses and help guide peer debates.

*Note: Once you hit Level 5, 10, 17 or 25 on our connected Discord activities, you must verify your profile status on this website to manually claim your reward Bags.*

#### Selected Access Tiers:
*   **Access Tier:** Highly-coveted position awarded based on organic contributions, consistent positive presence, and educational initiatives. Candidates are nominated directly by existing Access members.`
  },
  {
    id: 'faq-guide',
    title: 'Comprehensive FAQs',
    category: 'FAQ',
    iconName: 'HelpCircle',
    content: `### Quick Knowledge Base

#### Is Concrete a trading dApp or direct yield farm?
No. Concrete Protocol is a decentralized vault infrastructure. It is not an active trading engine, nor does it host speculative token exchanges. It provides automated, risk-managed yield and borrowing conduits designed for long-term holders and institutions.

#### Are ctAssets safe to hold long term?
ctAssets represent real, 1-to-1 backed deposits inside highly secure, heavily audited smart contracts. They accumulate yield continuously through a rising index multiplier, meaning you can retrieve your asset plus accrued value whenever you choose.

#### How does Custody Connect ensure compliance?
It enables authorized custodian hardware modules (HSMs) to interact programmatically with secure smart contracts. Assets settle immediately from the secure custody framework to Concrete's isolated vaults without intermediate hot wallet exposure, keeping audit logs pristine.

#### How often do vaults rebalance?
Vaults analyze market rates continuously. Safe, transaction-optimized rebalancings occur when rate fluctuations are large enough to exceed transition gas costs, guaranteeing optimum yield returns.`
  },
  {
    id: 'defi-intro',
    title: 'DeFi Basics & Architecture',
    category: 'DeFi Knowledge Hub',
    iconName: 'BookOpen',
    content: `### Understanding Decentralized Finance (DeFi)

Decentralized Finance (DeFi) is a blockchain-powered financial ecosystem that allows people to access financial services without relying on traditional intermediaries such as banks, brokers, payment processors, or centralized institutions.

Through smart contracts, users can:
*   Earn yield
*   Lend assets
*   Borrow assets
*   Trade cryptocurrencies
*   Provide liquidity
*   Stake tokens
*   Participate in decentralized governance

All while maintaining ownership and control of their funds.

#### Traditional Finance vs DeFi:
*   **Traditional Finance:** Relies on centralized entities such as banks, payment processors, governments, brokerage firms, and financial institutions.
*   **Decentralized Finance:** Operates through decentralized blockchain networks and smart contracts.

#### Traditional Finance Characteristics:
*   Limited operating hours
*   Geographic restrictions
*   Approval requirements
*   Multiple intermediaries
*   Higher fees

#### Decentralized Finance Characteristics:
*   Open 24/7
*   Global accessibility
*   Permissionless participation
*   Increased transparency
*   User-controlled assets (non-custodial)`
  },
  {
    id: 'defi-mechanics',
    title: 'How DeFi Works: Pools & Contracts',
    category: 'DeFi Knowledge Hub',
    iconName: 'Cpu',
    content: `### How DeFi Works

At the core of DeFi are **Smart Contracts**. These are self-executing programs deployed on blockchains that automatically perform actions when predetermined conditions are met.

#### Core Benefits:
*   No middlemen
*   Automated execution
*   Absolute transparency
*   Security through code
*   Reduced operational costs

#### What are Liquidity Pools?
Liquidity pools are collections of assets locked within smart contracts. They provide liquidity for decentralized exchanges. Users who provide liquidity may earn:
*   Trading fees
*   Protocol incentives
*   Additional rewards

Common examples include Uniswap Pools, Curve Pools, and Balancer Pools.

#### What are Stablecoins?
Stablecoins are cryptocurrencies designed to maintain a stable value. Common examples include USDC, USDT, and DAI. They provide:
*   Reduced volatility
*   Easier accounting
*   Frictionless usage across DeFi

#### What is TVL?
TVL stands for **Total Value Locked**. It measures the total amount of assets deposited into a protocol. Higher TVL often indicates:
*   Greater adoption
*   More liquidity
*   Increased ecosystem participation

#### What are Governance Tokens?
Governance tokens allow holders to participate in protocol decisions. Token holders may vote on:
*   Protocol upgrades
*   Fee structures
*   Treasury usage
*   Ecosystem initiatives

Governance creates community-driven development.`
  },
  {
    id: 'defi-yield-opt',
    title: 'Yield, APY & Vault Optimizers',
    category: 'DeFi Knowledge Hub',
    iconName: 'DollarSign',
    content: `### Understanding Yield & APY

Yield represents the foundation of wealth generation on-chain. Capital routing leverages automated aggregators to capture optimum rates.

#### What is Yield?
Yield refers to the return earned on deposited assets.

For example, if you deposit $1,000 with a 10% annual yield, after one year you will have $1,100. The additional $100 represents yield generated from organic protocol activity.

#### What is APY?
APY stands for **Annual Percentage Yield**. APY includes the effects of compounding. 10% APY means earnings are continuously added back into your position, generating additional returns over time. Note that higher APYs often come with higher levels of risk.

#### What is Yield Farming?
Yield farming involves allocating capital to various protocols to maximize returns. Users move funds between opportunities to capture the highest available yield.

#### Core Benefits of Yield Farming:
*   Potentially higher returns

#### Major Risks of Yield Farming:
*   Smart contract risk
*   Impermanent loss
*   Market volatility
*   Increased complexity

#### What are Vaults?
Vaults are automated investment strategies. Users deposit assets into a vault, and the vault automatically:
*   Allocates capital
*   Monitors opportunities
*   Rebalances positions
*   Optimizes returns

Vaults reduce the need for manual management.

#### What is Yield Optimization?
Yield optimization is the process of moving capital to the most efficient opportunities available. Instead of manually chasing returns, automated systems can:
*   Compare strategies
*   Rebalance positions
*   Improve efficiency

Protocols such as Concrete specialize in automated yield optimization.

#### What are Yield Aggregators?
Yield aggregators collect opportunities from multiple protocols and automatically allocate capital. They offer:
*   Reduced complexity
*   Improved efficiency
*   Automated management

Examples include automated vault systems and optimization protocols.`
  },
  {
    id: 'defi-lend-borrow',
    title: 'Lending, Borrowing & Collateral',
    category: 'DeFi Knowledge Hub',
    iconName: 'Calculator',
    content: `### Debt Infrastructure: Lending & Borrowing

DeFi lending allows users to act as vaults or credit facilities themselves, utilizing transparent mathematical margins.

#### What is Lending?
Lending allows users to deposit assets into a protocol and earn returns. The protocol then lends those assets to borrowers. Popular examples include Aave, Compound, and Morpho.

#### Core Benefits of Lending:
*   Passive income
*   Capital utilization
*   Liquidity provision

#### What is Borrowing?
Borrowing allows users to access liquidity without selling their assets.

For example, if you own ETH but need USDC, instead of selling ETH you can deposit ETH as collateral and borrow USDC against it.

#### Core Benefits of Borrowing:
*   Maintain asset exposure
*   Access liquidity
*   Improve capital efficiency

#### What is Collateral?
Collateral is an asset pledged to secure a loan. For example, depositing $1,000 ETH lets you borrow $500 USDC. ETH serves as collateral for the loan, protecting lenders against borrower default.

#### What is Liquidation?
Liquidation occurs when collateral value falls below required safety thresholds.

For example, if you deposit ETH worth $1,000 and borrow $700, and the ETH price drops significantly, your collateral ratio becomes unsafe. The protocol may automatically liquidate part of your position to protect lenders. Liquidation is one of the biggest risks in DeFi.`
  },
  {
    id: 'defi-staking',
    title: 'Staking & Restaking Pathways',
    category: 'DeFi Knowledge Hub',
    iconName: 'Coins',
    content: `### Security and Restaking Channels

Modern Proof-of-Stake protocols utilize native capital locking to defend ledger integrity, giving rise to multi-layered reward rates.

#### What is Staking?
Staking involves locking assets to help secure a blockchain network. Participants receive rewards for contributing to network security.

#### Core Benefits of Staking:
*   Passive income
*   Network participation
*   Long-term ecosystem support

#### What is Restaking?
Restaking allows already staked assets to secure additional protocols.

#### Core Benefits of Restaking:
*   Additional yield opportunities

#### Major Risks of Restaking:
*   Additional exposure
*   More complex risk profiles`
  },
  {
    id: 'defi-future-risks',
    title: 'Benefits, Risks & Future Trends',
    category: 'DeFi Knowledge Hub',
    iconName: 'Compass',
    content: `### Benefits, Challenges, & The Future

The architecture of decentralized protocols marks a generational leap, yet participants must stay cognizant of systemic risks.

#### Common Risks in DeFi:
1.  **Smart Contract Risk:** Code vulnerabilities may result in exploits.
2.  **Market Risk:** Asset prices may fluctuate significantly.
3.  **Liquidation Risk:** Borrowed positions may be liquidated.
4.  **Liquidity Risk:** Assets may become difficult to withdraw.
5.  **Protocol Risk:** A protocol may fail due to technical or operational issues.

#### Core Benefits of DeFi:
*   Global accessibility
*   24/7 operation
*   Unrivaled transparency
*   User ownership
*   Financial innovation
*   Increased efficiency
*   Reduced reliance on intermediaries

#### Core Challenges of DeFi:
*   Complexity
*   Security risks
*   Volatility
*   Learning curve
*   Regulatory uncertainty

#### The Future of DeFi:
The next generation of DeFi focuses on:
*   Automation
*   Institutional adoption
*   Improved user experience
*   Better risk management
*   Cross-chain interoperability
*   Scalable infrastructure

Protocols like Concrete aim to simplify these experiences by making DeFi more accessible, efficient, and user-friendly.

#### Final Thoughts:
DeFi represents one of the most significant innovations in modern finance. By removing intermediaries and leveraging blockchain technology, decentralized finance enables users to access financial opportunities that were previously restricted to traditional institutions. Understanding these concepts provides the foundation needed to explore advanced protocols, automated vaults, institutional infrastructure, and the broader future of on-chain finance.`
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'Is Concrete beginner-friendly?',
    answer: 'Absolutely. The protocol operates in the background through automated vaults. You do not need deep experience or high-frequency adjustments; Concrete takes care of yield scanning, risk routing, and optimization automatically.',
    category: 'General'
  },
  {
    id: 'f2',
    question: 'What are ctAssets?',
    answer: 'ctAssets are interest-bearing vault proof tokens (e.g. ctUSDC). Rather than paying you rewards in fluctuating secondary coins, ctAssets grow in value over time based on an accruing multiplier exchange index.',
    category: 'Products'
  },
  {
    id: 'f3',
    question: 'Do I need to manually rebalance assets?',
    answer: 'No. Concrete Earn uses intelligent algorithms to automate optimization. It monitors interest rates on diverse lending systems to rebalance asset pools on behalf of all participants together, minimizing transaction fees.',
    category: 'Products'
  },
  {
    id: 'f4',
    question: 'How is vault yield generated?',
    answer: 'Yield is extracted from highly rated baseline DeFi protocols including secure decentralized lending platforms, structured liquidity pools, and algorithmic money markets under strict safety rules.',
    category: 'General'
  },
  {
    id: 'f5',
    question: 'Can institutions use Concrete Protocol?',
    answer: 'Yes. Features like Custody Connect are engineered directly for institutions, allowing custodians to access high on-chain yields directly from secure, compliance-ready setups.',
    category: 'Institutional'
  },
  {
    id: 'f6',
    question: 'Is DeFi yield risk-free?',
    answer: 'No decentralized technology is completely risk-free. DeFi involves market movements, coding bugs, and external liquidity fluctuations. Concrete uses rigorous multi-sig protection, audited code, and automatic liquidation safeguards to minimize this risk.',
    category: 'General'
  },
  {
    id: 'f7',
    question: 'How do community members earn Bags?',
    answer: 'Ecosystem contributors earn Bags by leveling up their community ranks, checking in daily on the platform, inviting friends through valid referral systems, and submitting approved weekly articles.',
    category: 'Community & XP'
  },
  {
    id: 'f8',
    question: 'What are the main requirements for weekly articles?',
    answer: 'Weekly articles must be educational, well-written, and focus on details explaining vaults, borrowing, safety, or custody systems. Spam essays are ignored; high-quality, peer-reviewed articles earn 400 Bags.',
    category: 'Community & XP'
  }
];
