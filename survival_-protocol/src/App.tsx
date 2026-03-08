import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, 
  Flame, 
  Shield, 
  TrendingUp, 
  Info, 
  ChevronDown, 
  ExternalLink,
  Lock,
  Zap,
  Trophy,
  Clock
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip 
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---
interface Phase {
  id: number;
  supply: number;
  status: 'completed' | 'active' | 'upcoming';
}

// --- Mock Data ---
const TOTAL_SUPPLY = 8888;
const MINTED_COUNT = 0;
const MINT_STARTED = false;
const MAX_PER_WALLET = 8;
const PHASES_DATA: Phase[] = Array.from({ length: 32 }, (_, i) => ({
  id: i + 1,
  supply: Math.round(TOTAL_SUPPLY * Math.pow(0.8, i)),
  status: i === 0 ? 'active' : 'upcoming'
}));

const TOTAL_VALUE_ETH = 4.444;
const TOKENOMICS_DATA = [
  { name: 'Winners (Final 8)', value: 3.444 },
  { name: 'Survivors Pool', value: 0.5 },
  { name: 'Dev & Ops', value: 0.5 },
];

const COLORS = ['#FFFFFF', '#888888', '#333333'];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center",
      scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
          <span className="text-black font-bold text-xl tracking-tighter">S</span>
        </div>
        <span className="font-display font-bold tracking-widest text-xl uppercase">Survival</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest opacity-60">
        <a href="#about" className="hover:opacity-100 transition-opacity">Protocol</a>
        <a href="#timeline" className="hover:opacity-100 transition-opacity">Timeline</a>
        <a href="#tokenomics" className="hover:opacity-100 transition-opacity">Economics</a>
        <a href="#faq" className="hover:opacity-100 transition-opacity">FAQ</a>
      </div>

      <div className="flex items-center gap-4">
        <a 
          href="https://opensea.io/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative group bg-white text-black px-6 py-2 rounded-none font-display font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-colors flex items-center gap-2"
        >
          <ExternalLink size={14} />
          OpenSea
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full mb-10 bg-white/5 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/60">
            {MINT_STARTED ? "Protocol Active: Phase 01" : "Protocol Initializing: Minting Soon"}
          </span>
        </div>
        
        <h1 className="font-display text-7xl md:text-[10rem] font-bold tracking-tighter leading-[0.85] mb-10 uppercase italic">
          Survival <br />
          <span className="text-white/10">Is Not</span> <br />
          Guaranteed
        </h1>

        <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-14 font-light leading-relaxed tracking-tight">
          A minimalist experiment in progressive scarcity. 8,888 NFTs enter a 32-phase elimination protocol. 
          Only <span className="text-white font-medium">8 will remain</span>.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-20">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold">Mint Progress</span>
            <div className="text-4xl font-display font-bold tabular-nums tracking-tighter">
              {MINT_STARTED ? (
                <>
                  {MINTED_COUNT.toLocaleString()} <span className="text-white/10">/ {TOTAL_SUPPLY.toLocaleString()}</span>
                </>
              ) : (
                <span className="text-white/20 italic">COMING SOON</span>
              )}
            </div>
          </div>
          <div className="w-px h-14 bg-white/10 hidden md:block" />
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold">Current Phase</span>
            <div className="text-4xl font-display font-bold tracking-tighter">00 <span className="text-white/10">/ 32</span></div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          <a 
            href="https://opensea.io/collection/survival-is-not-guaranteed"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white text-black px-16 py-6 rounded-none font-display font-bold text-sm uppercase tracking-[0.3em] hover:bg-white/90 transition-all overflow-hidden block"
          >
            <span className="relative z-10">Mint — 0.0005 ETH</span>
            <div className="absolute inset-0 bg-black/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
          </a>
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-white/40 text-[9px] uppercase tracking-[0.2em] font-bold">
              <Shield size={12} className="text-emerald-500" />
              <span>Verified OpenSea Drop — Secure Minting via OpenSea</span>
            </div>
            <p className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-medium max-w-xs text-center leading-relaxed">
              We use OpenSea to ensure your safety and avoid direct wallet connections to new platforms.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/20">Scroll to explore</span>
        <ChevronDown size={16} className="text-white/20 animate-bounce" />
      </motion.div>
    </section>
  );
};

const About = () => {
  const features = [
    {
      icon: <Flame size={20} />,
      title: "Random Burn",
      description: "Every 24 hours, a percentage of the supply is permanently destroyed on-chain. No one is safe."
    },
    {
      icon: <TrendingUp size={20} />,
      title: "Scarcity Yield",
      description: "As supply drops, rarity increases exponentially. Survivors inherit the value of the fallen."
    },
    {
      icon: <Shield size={20} />,
      title: "ERC-7213",
      description: "Built on the upgradeable NFT standard, allowing dynamic metadata updates and on-chain burn logic."
    }
  ];

  return (
    <section id="about" className="py-40 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">The Protocol</h2>
            <h3 className="font-display text-5xl md:text-[5.5rem] font-bold mb-10 uppercase italic leading-[0.9] tracking-tighter">
              Designed <br /> 
              For <br /> 
              <span className="text-white/20">Extinction</span>
            </h3>
            <p className="text-white/50 text-xl leading-relaxed mb-12 font-light tracking-tight">
              SURVIVAL is a survival game played on the Ethereum blockchain. It challenges the traditional NFT model of "buy and hold" by introducing a mandatory risk factor. 
              Your NFT is either a survivor or fuel for the protocol.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4 p-6 border border-white/5 bg-white/2">
                <div className="flex items-center gap-3 text-white/80">
                  <Zap size={16} className="text-white" />
                  <span className="font-display font-bold uppercase tracking-widest text-[10px]">24H Phases</span>
                </div>
                <p className="text-white/30 text-[10px] uppercase tracking-widest leading-relaxed font-bold">Protocol cycle duration</p>
              </div>
              <div className="space-y-4 p-6 border border-white/5 bg-white/2">
                <div className="flex items-center gap-3 text-white/80">
                  <Lock size={16} className="text-white" />
                  <span className="font-display font-bold uppercase tracking-widest text-[10px]">8 Survivors</span>
                </div>
                <p className="text-white/30 text-[10px] uppercase tracking-widest leading-relaxed font-bold">Final reward recipients</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="p-10 border border-white/5 bg-white/2 group transition-colors hover:bg-white/5"
              >
                <div className="flex items-start gap-8">
                  <div className="p-4 bg-white/5 text-white group-hover:bg-white group-hover:text-black transition-colors">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-2xl font-bold uppercase tracking-tight mb-3">{f.title}</h4>
                    <p className="text-white/30 text-sm leading-relaxed font-light tracking-tight">{f.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Timeline = () => {
  return (
    <section id="timeline" className="py-40 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">The Roadmap</h2>
          <h3 className="font-display text-5xl md:text-[5.5rem] font-bold uppercase italic tracking-tighter leading-none">
            32 Phases <br /> 
            <span className="text-white/20">Of Attrition</span>
          </h3>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-6 overflow-x-auto pb-16 px-6 no-scrollbar snap-x">
          {PHASES_DATA.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "min-w-[320px] p-10 border snap-center transition-all duration-500 group",
                p.status === 'active' 
                  ? "border-white bg-white text-black shadow-[0_0_40px_rgba(255,255,255,0.1)]" 
                  : "border-white/5 bg-white/2 text-white hover:border-white/20"
              )}
            >
              <div className="flex justify-between items-start mb-16">
                <span className="text-5xl font-display font-bold tracking-tighter italic">#{p.id.toString().padStart(2, '0')}</span>
                {p.status === 'active' && (
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 bg-black text-white animate-pulse">
                    Active
                  </span>
                )}
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] opacity-40 mb-2 font-bold">Target Supply</div>
                  <div className="text-3xl font-display font-bold tracking-tighter">{p.supply.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] opacity-40 mb-2 font-bold">Burn Rate</div>
                  <div className="text-3xl font-display font-bold tracking-tighter">~20%</div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-current/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] opacity-40 font-bold">Phase Window</div>
                    <div className="text-xs font-bold tracking-widest mt-1">24:00:00</div>
                  </div>
                  <Clock size={16} className="opacity-20" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto mt-20 text-center">
        <div className="p-16 border border-white/5 bg-white/2 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8">
            <Trophy size={60} className="text-white/5 transition-transform group-hover:scale-110" />
          </div>
          <h4 className="font-display text-4xl font-bold mb-6 uppercase italic tracking-tighter">The Final Eight</h4>
          <p className="text-white/30 leading-relaxed font-light tracking-tight text-lg">
            The protocol concludes when only 8 NFTs remain. These final survivors share the grand prize pool 
            and achieve the ultimate rarity status in the ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
};

const Tokenomics = () => {
  return (
    <section id="tokenomics" className="py-40 px-6 bg-white/2 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="h-[450px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={TOKENOMICS_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={110}
                  outerRadius={150}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {TOKENOMICS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '0px', color: '#fff' }}
                  itemStyle={{ color: '#fff', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold">Total Value</span>
              <span className="text-4xl font-display font-bold tracking-tighter">{TOTAL_VALUE_ETH} ETH</span>
            </div>
          </div>

          <div>
            <h2 className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">Tokenomics</h2>
            <h3 className="font-display text-5xl md:text-[5.5rem] font-bold mb-14 uppercase italic leading-[0.9] tracking-tighter">Revenue <br /> Split</h3>
            
            <div className="space-y-10">
              {TOKENOMICS_DATA.map((item, i) => (
                <div key={i} className="flex items-start gap-8 group">
                  <div className="w-5 h-5 mt-1 border border-white/10 transition-transform group-hover:scale-110" style={{ backgroundColor: COLORS[i] }} />
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <h4 className="font-display text-2xl font-bold uppercase tracking-tight">{item.name}</h4>
                      <span className="text-white/20 text-xs font-mono font-bold tracking-widest">{Math.round((item.value / TOTAL_VALUE_ETH) * 100)}%</span>
                    </div>
                    <p className="text-white/30 text-sm leading-relaxed max-w-md font-light tracking-tight">
                      {i === 0 ? `Distributed equally among the final 8 survivors (${(item.value / 8).toFixed(3)} ETH each).` : 
                       i === 1 ? "Distributed progressively to survivors of each phase based on duration." : 
                       "Allocated for smart contract audits, infrastructure, and protocol maintenance."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SmartContract = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('0x832217EB5b2ca1C61537d082D2e2Eb0d8B833498');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contractCode = `// ERC-7213 Survival Protocol
contract Survival is ERC7213 {
    uint256 public currentPhase = 1;
    uint256 public totalBurned = 0;

    // Chainlink VRF selection
    function executePhaseBurn(uint256 randomSeed) external onlyOwner {
        uint256[] memory toBurn = _selectRandom(randomSeed);
        for (uint i = 0; i < toBurn.length; i++) {
            _burn(toBurn[i]); // permanent
            totalBurned++;
        }
        currentPhase++;
    }

    // Metadata updates on phase change
    function tokenURI(uint256 id) public view override returns (string memory) {
        return _buildMetadata(id, currentPhase);
    }
}`;

  return (
    <section id="protocol" className="py-40 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <div className="mb-12 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 relative group">
            <div className="absolute inset-0 bg-white/5 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <Shield size={32} className="text-white relative z-10" />
          </div>
          <h2 className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">The Architecture</h2>
          <h3 className="font-display text-5xl md:text-[5.5rem] font-bold uppercase italic tracking-tighter leading-none mb-12">
            ERC-7213 <br /> 
            <span className="text-white/20 text-glow">Protocol</span>
          </h3>
          <p className="text-white/30 text-xl leading-relaxed max-w-3xl mx-auto font-light tracking-tight mb-16">
            The SURVIVAL protocol utilizes the ERC-7213 standard, enabling native on-chain burn mechanisms and 
            dynamic metadata updates. Fully decentralized, fully transparent.
          </p>

          <div className="inline-flex flex-col items-center gap-4 p-8 border border-white/10 bg-white/2 backdrop-blur-sm relative group">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-[9px] uppercase tracking-[0.5em] text-white/40 font-bold mb-2">Official Deployer Wallet</div>
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 flex items-center justify-center border border-white/10">
                  <Shield size={16} className="text-white/40" />
                </div>
                <div className="text-lg md:text-2xl font-mono font-bold tracking-tighter text-white/90">
                  0x832217EB5b2ca1C61537d082D2e2Eb0d8B833498
                </div>
              </div>
              
              <button 
                onClick={handleCopy}
                className="relative bg-white text-black px-8 py-3 font-display font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white/90 transition-all flex items-center gap-2"
              >
                {copied ? <Shield size={12} className="text-emerald-600" /> : <Wallet size={12} />}
                {copied ? 'COPIED!' : 'COPY ADDRESS'}
              </button>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold mt-2">
                Support our project if you think we are doing good on Ethereum.
              </p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold mt-2">
              This wallet will be used exclusively for protocol deployment and contract management.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-6">
            {[
              { title: "On-Chain Burn", desc: "Random selection and permanent destruction handled by the smart contract. Once burned, the asset is removed from the blockchain forever." },
              { title: "Dynamic Metadata", desc: "NFT traits and visual state evolve as you progress through survival phases. Your NFT's appearance reflects its survival history." },
              { title: "Fair Randomness", desc: "Utilizing Chainlink VRF to ensure provably fair elimination selection. The protocol cannot be gamed by the team or participants." }
            ].map((item, i) => (
              <div key={i} className="p-10 border border-white/5 bg-white/2 hover:border-white/20 transition-all duration-500 group">
                <h5 className="font-display font-bold uppercase tracking-widest text-lg mb-4 group-hover:text-glow transition-all">{item.title}</h5>
                <p className="text-white/30 text-sm leading-relaxed font-light tracking-tight">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-white/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative border border-white/10 bg-black/80 backdrop-blur-xl font-mono text-[10px] md:text-xs leading-relaxed overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10 bg-white/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
                </div>
                <span className="ml-4 text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold">Survival.sol</span>
              </div>
              <div className="p-8 overflow-x-auto no-scrollbar">
                <pre className="text-white/50">
                  {contractCode}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RevealSection = () => {
  const [isBurning, setIsBurning] = useState(false);

  useEffect(() => {
    const burnInterval = setInterval(() => {
      setIsBurning(true);
      setTimeout(() => setIsBurning(false), 2000);
    }, 5000);

    return () => {
      clearInterval(burnInterval);
    };
  }, []);

  return (
    <section id="reveal" className="py-40 px-6 bg-white text-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-32">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[9px] uppercase tracking-[0.5em] text-black/30 mb-6 font-bold">The Transformation</h2>
              <h3 className="font-display text-5xl md:text-[5.5rem] font-bold mb-12 uppercase italic leading-[0.9] tracking-tighter">
                Reveal After <br /> 
                <span className="text-black/10">Sold Out</span>
              </h3>
              <p className="text-black/40 text-xl leading-relaxed mb-16 max-w-xl font-light tracking-tight">
                NFTs initially mint as minimalist placeholders. The true visual identity and traits are only 
                unlocked once the collection is 100% sold out. Survivors will witness the transformation 
                immediately after the final mint.
              </p>
              
              <div className="inline-flex items-center gap-6 p-8 border border-black/5 bg-black/2">
                <div className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center bg-white shadow-sm">
                  <Lock size={24} className="text-black/60" />
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-30 mb-1">Current Status</div>
                  <div className="font-display font-bold uppercase tracking-[0.2em] text-lg">Locked Until Sold Out</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-[550px] aspect-square bg-black flex items-center justify-center relative group overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.3)]">
            <AnimatePresence mode="wait">
              {!isBurning ? (
                <motion.div 
                  key="normal"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                  className="relative flex items-center justify-center"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="w-80 h-80 border border-white/5 rounded-full flex items-center justify-center"
                  >
                    <div className="w-64 h-64 border border-white/5 rounded-full flex items-center justify-center">
                      <div className="w-48 h-48 border border-white/5 rounded-full" />
                    </div>
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-[12rem] tracking-tighter text-white/10 select-none">?</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="burning"
                  initial={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                  className="absolute inset-0 flex items-center justify-center overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 via-transparent to-transparent" />
                  <span className="font-display font-bold text-6xl text-white tracking-tighter uppercase italic animate-pulse">Burning...</span>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/20 m-8" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-white/20 m-8" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-white/20 m-8" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-white/20 m-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Why mint on OpenSea instead of your website?",
      a: "To ensure maximum security for our community. Many users are rightfully cautious about connecting their wallets to new websites. By using OpenSea's industry-leading infrastructure, you can mint with complete peace of mind, knowing your assets are protected by the most trusted platform in the space."
    },
    {
      q: "What happens if my NFT burns?",
      a: "If your NFT is selected for burning, it is permanently destroyed on-chain. It will no longer exist in your wallet and cannot be recovered. This is the core risk of the protocol."
    },
    {
      q: "When does the reveal happen?",
      a: "The reveal process begins immediately after the collection is sold out. Metadata updates will be pushed to the ERC-7213 contract in stages."
    },
    {
      q: "How many can I mint?",
      a: "There is a strict limit of 8 NFTs per wallet to ensure a fair distribution and prevent protocol manipulation."
    },
    {
      q: "Is the burn truly random?",
      a: "Yes. We use Chainlink VRF (Verifiable Random Function) to generate provably fair random numbers on-chain for the elimination process."
    },
    {
      q: "Is the contract verified?",
      a: "The smart contract will be fully verified on Etherscan and audited by a leading security firm prior to launch."
    }
  ];

  return (
    <section id="faq" className="py-40 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-[9px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">The Knowledge Base</h2>
          <h3 className="font-display text-5xl md:text-7xl font-bold mb-12 uppercase italic tracking-tighter leading-none">Protocol <br /> <span className="text-white/20 text-glow">FAQ</span></h3>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-white/5 bg-white/2 hover:border-white/10 transition-all duration-300">
              <summary className="flex justify-between items-center p-8 cursor-pointer list-none">
                <span className="font-display font-bold uppercase tracking-widest text-lg group-hover:text-glow transition-all">{faq.q}</span>
                <ChevronDown size={20} className="group-open:rotate-180 transition-transform opacity-20" />
              </summary>
              <div className="px-8 pb-8 text-white/30 text-base leading-relaxed font-light tracking-tight border-t border-white/5 pt-6">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('0x832217EB5b2ca1C61537d082D2e2Eb0d8B833498');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="py-32 px-6 border-t border-white/5 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-20">
          <div className="flex flex-col items-center md:items-start gap-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-none shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                <span className="text-black font-bold text-xl tracking-tighter">S</span>
              </div>
              <span className="font-display font-bold tracking-[0.2em] text-2xl uppercase italic">Survival</span>
            </div>
            <p className="text-white/10 text-[9px] uppercase tracking-[0.4em] font-bold">© 2026 Survival Protocol. All rights reserved.</p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6 max-w-md text-center md:text-right">
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold">Official Deployer Wallet</h4>
              <p className="text-[11px] text-white/20 leading-relaxed font-medium">
                This is the verified wallet used for smart contract deployment and protocol operations.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-auto">
              <div className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white/60 px-6 py-4 w-full md:w-auto">
                <span className="font-mono text-xs md:text-sm font-bold tracking-tight">0x832217EB5b2ca1C61537d082D2e2Eb0d8B833498</span>
              </div>
              <button 
                onClick={handleCopy}
                className="bg-white text-black px-10 py-3 font-display font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white/90 transition-all w-full md:w-auto flex items-center justify-center gap-2"
              >
                {copied ? <Shield size={12} className="text-emerald-600" /> : <Wallet size={12} />}
                {copied ? 'COPIED!' : 'COPY ADDRESS'}
              </button>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold mt-2">
                Support our project if you think we are doing good on Ethereum.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-12 border-t border-white/5 flex flex-wrap justify-center gap-12 text-[9px] uppercase tracking-[0.3em] font-bold text-white/30">
          <a href="#" className="hover:text-white transition-colors hover:text-glow">Twitter</a>
          <a href="#" className="hover:text-white transition-colors hover:text-glow">Discord</a>
          <a href="#" className="hover:text-white transition-colors hover:text-glow">Etherscan</a>
          <a href="#" className="hover:text-white transition-colors hover:text-glow">OpenSea</a>
        </div>
        
        {/* Subtle background text */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.02] whitespace-nowrap">
          <span className="font-display font-bold text-[20vw] uppercase italic tracking-tighter">SURVIVAL PROTOCOL</span>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <RevealSection />
      <Tokenomics />
      <SmartContract />
      <FAQ />
      <Footer />
    </div>
  );
}
