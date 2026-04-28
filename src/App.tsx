import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Activity, Crosshair, Map, Monitor, ChevronRight, BarChart2, Zap, Target, Book, Search, Sun, Moon, Copy, Check } from 'lucide-react';

const MODULES = [
  { id: 'module-1', title: 'The Foundation', icon: Layers },
  { id: 'module-2', title: 'Gamma Levels', icon: Activity },
  { id: 'module-3', title: 'Quantitative Models', icon: Crosshair },
  { id: 'module-4', title: 'Trading Playbook', icon: Map },
  { id: 'module-5', title: 'Platform Setup', icon: Monitor },
  { id: 'module-6', title: 'Glossary', icon: Book },
];

type GlossaryTerm = {
  term: string;
  subtitle?: string;
  def: string;
  impact: string;
};

const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: "Delta Hedging", def: "A strategy where market makers constantly buy/sell the underlying asset to keep their directional exposure neutral.", impact: "This mechanical buying/selling affects liquidity and heavily dictates price action." },
  { term: "Gamma", def: "Measures how fast an option's delta changes as the underlying price moves.", impact: "High gamma forces rapid hedging, translating into massive buying/selling volume that amplifies price moves." },
  { term: "Net GEX (Net Gamma Exposure)", def: "The overall balance of market maker gamma positioning (positive or negative).", impact: "Determines the 'regime' the market is in—either choppy and range-bound (positive) or aggressive and trending (negative)." },
  { term: "Core Resistance", def: "The strike price with the highest net call gamma exposure.", impact: "Acts as a structural ceiling. Dealers sell the underlying to remain neutral, causing rallies to stall." },
  { term: "Put Support", def: "The strike price with the highest net put gamma exposure.", impact: "Acts as a structural floor. Puts being monetized leads to dealers buying back the underlying, causing bounces." },
  { term: "HVL", subtitle: "High Volatility Level", def: "The transition zone where the market's overall gamma flips from positive to negative.", impact: "Above it = positive gamma (range-bound chop). Below it = negative gamma (momentum, massive swings)." },
  { term: "1-Day Expected Move", def: "A volatility indicator predicting the statistical high and low boundaries for the day.", impact: "The S&P 500 stays inside this range ~85% of the time. Used for take-profits and reversal trades." },
  { term: "0DTE Levels", def: "Gamma levels calculated purely from options expiring today (Zero Days to Expiration).", impact: "Extremely sensitive levels that act as massive intraday magnets for price action." },
  { term: "GEX Levels", def: "Secondary levels representing strikes with high net gamma after Core Resistance and Put Support.", impact: "Used by day traders for precise gamma scalping and take-profit targets." },
  { term: "Blind Spots", def: "Hidden market reaction zones derived from correlated assets like bonds or commodities.", impact: "Helps you avoid opening trades into hidden institutional friction." }
];

export default function App() {
  const [activeModule, setActiveModule] = useState('module-1');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = MODULES.map((m) => document.getElementById(m.id));
      let currentActive = activeModule;
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentActive = section.id;
            break;
          }
        }
      }
      if (currentActive !== activeModule) {
        setActiveModule(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeModule]);

  const scrollToModule = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 40, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] flex font-sans scroll-smooth">
      {/* Sidebar Navigation */}
      <nav className="fixed hidden md:flex flex-col w-64 h-screen border-r border-black/10 bg-[#FDFCFB] p-6 z-10">
        <div className="mb-10 flex items-baseline gap-3">
          <h1 className="font-serif font-black text-3xl tracking-tight uppercase">FloQ</h1>
        </div>
        
        <div className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-4">
          Trading Guide
        </div>
        
        <div className="flex flex-col gap-2">
          {MODULES.map((mod, idx) => {
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => scrollToModule(mod.id)}
                className={`flex items-center gap-3 px-3 py-3 text-left transition-all ${
                  isActive ? 'border-b border-black text-black' : 'opacity-40 hover:opacity-100 hover:border-b hover:border-black text-black'
                }`}
              >
                <span className="font-serif italic text-xs">0{idx + 1}</span>
                <span className="text-[11px] font-bold uppercase tracking-wider flex-1">{mod.title}</span>
                {isActive && <ChevronRight size={14} />}
              </button>
            );
          })}
        </div>
        
        <div className="mt-auto pt-6 border-t border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-40 font-bold mt-1">
            Vol. 01 — Journal
          </div>
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 border border-black/10 hover:bg-black/5 transition-colors bg-white shadow-sm"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 relative">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 bg-[#FDFCFB]/90 backdrop-blur-md border-b border-black/10 p-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <h1 className="font-serif font-black text-lg tracking-tight uppercase">FloQ</h1>
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Academy</span>
          </div>
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 border border-black/10 hover:bg-black/5 transition-colors bg-white shadow-sm"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-12 md:py-24 space-y-32">
          
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-2xl pb-12 border-b border-black/10"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
              The Quantitative Trading Journal
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.1] text-black">
              The Options Flow <br />
              <span className="italic">Trading Guide</span>
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed max-w-xl">
              An institutional approach to the financial ecosystem. Learn the foundation of options-driven markets, quantitative models, and actionable strategies.
            </p>
          </motion.div>

          {/* Module 1 */}
          <section id="module-1" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 01</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-10">The Foundation of Options-Driven Markets</h2>
            
            <div className="space-y-12">
              <div className="max-w-3xl">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-black/10 pb-2">Why Traditional Technical Analysis is No Longer Enough</h3>
                <p className="text-neutral-600 leading-relaxed text-lg">
                  The global financial ecosystem has experienced a fundamental transition in its underlying price discovery mechanisms. 
                  Since 2021, options trading volumes have systematically surpassed the volumes of the underlying cash equity markets. 
                  This evolution means that the hedging activities of market makers—the primary counterparties to retail and institutional 
                  options trades—now constitute a dominant force in intraday and swing-term price action.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 border border-black/5 shadow-sm group">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 mb-4 bg-emerald-50 inline-block px-2 py-1">Mechanism</h3>
                  <h4 className="text-2xl font-serif italic mb-3">The Role of the Market Maker and Delta Hedging</h4>
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    Market makers are not in the business of taking directional bets; their goal is to provide liquidity and collect the spread. 
                    To protect themselves from market movements, they use a strategy called <strong className="font-bold text-black">delta hedging</strong>. 
                    This means they constantly buy or sell the underlying asset (or futures) to keep their directional exposure neutral. 
                  </p>
                </div>
                
                <div className="p-8 bg-black text-white rounded-tr-[40px] shadow-sm">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-4 bg-white/10 inline-block px-2 py-1">Metrics</h3>
                  <h4 className="text-2xl font-serif italic mb-3">What is Gamma and Why Does It Move Markets?</h4>
                  <p className="text-neutral-300 leading-relaxed text-sm">
                    Gamma measures how fast an option's delta changes as the underlying price moves. When gamma is high, an option's 
                    delta changes very quickly, which forces dealers to adjust their hedges rapidly. This urgent need to hedge translates 
                    into massive buying or selling volume in the underlying asset.
                  </p>
                </div>
              </div>

              <div className="bg-[#F5F2EF] border border-black/5 p-8 md:p-10">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6 pb-2 border-b border-black/10 flex items-center justify-between">
                  <span>Positive vs. Negative Gamma Regimes</span>
                  <Activity size={16} className="opacity-50" />
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-8 text-sm italic font-serif">
                  To trade successfully, you must know what "gamma regime" the market is in. FlowDynamics calculates the Net Gamma Exposure (Net GEX) to determine this:
                </p>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-1 bg-emerald-800"></div>
                    <div>
                      <h4 className="text-xl font-serif italic text-black mb-1">Position Gamma (Low Volatility / Mean Reverting)</h4>
                      <p className="text-neutral-600 text-sm leading-relaxed">
                        When the market is in positive gamma, market makers hedge by buying when the price drops and selling when it rises. 
                        This dampens volatility, keeping the market trapped in a range and creating choppy, sideways movement.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-1 bg-red-800"></div>
                    <div>
                      <h4 className="text-xl font-serif italic text-black mb-1">Negative Gamma (High Volatility / Directional)</h4>
                      <p className="text-neutral-600 text-sm leading-relaxed">
                        When the market is in negative gamma, dealers must sell when the price drops and buy when it rises. 
                        This pro-cyclical hedging amplifies market moves, creating fast, aggressive trends and massive intraday swings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Module 2 */}
          <section id="module-2" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 02</span>
            </div>
            <div className="mb-12 border-b border-black/10 pb-8">
              <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-4">Mastering Gamma Levels</h2>
              <p className="text-neutral-600 text-lg max-w-3xl">
                OptionsFlow Gamma Levels are forward-looking price zones derived from options positioning, revealing exactly where institutions and market makers are forced to hedge aggressively.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-6">
              <GlossaryCard 
                idx={0}
                title="Core Resistance"
                subtitle="The Gamma Wall"
                def="This is the strike price with the highest net call gamma exposure across the option chain."
                impact="It acts as a structural ceiling. As price approach this level, dealers who are long gamma must sell the underlying to stay neutral, causing the price to stall or reject."
              />
              <GlossaryCard 
                idx={1}
                title="Put Support"
                subtitle="Floor"
                def="The strike price with the highest net put gamma exposure."
                impact="It acts as a structural floor. When price drops here, put holders monetize. Dealers buy back the underlying, creating a bounce."
                color="red"
              />
              <GlossaryCard 
                idx={2}
                title="High Volatility Level (HVL)"
                subtitle="Regime Compass"
                def="The transition zone where market overall gamma flips from positive to negative."
                impact="Price ABOVE HVL = positive gamma (range-bound chop). Price BELOW HVL = negative gamma (momentum, trends, high volatility)."
                color="emerald"
              />
              <GlossaryCard 
                idx={3}
                title="1-Day Expected Move"
                subtitle="Min & Max"
                def="A proprietary volatility indicator using historical implied volatility to forecast statistical high and low boundaries for the day."
                impact="The S&P 500 stays inside this range 85%-87% of the time."
              />
              <GlossaryCard 
                idx={4}
                title="0DTE Levels"
                subtitle="Intraday Magnets"
                def="Gamma levels calculated purely from options that expire on the current day."
                impact="They have the highest gamma and are incredibly sensitive, causing fast pinning or reversals."
              />
              <GlossaryCard 
                idx={5}
                title="GEX Levels (1-10)"
                subtitle="Secondary Ranges"
                def="Secondary levels representing the top 10 strikes with highest net gamma and delta exposure."
                impact="GEX 1 is the strongest. Actively used by day traders for precise take-profit targets."
              />
            </div>
          </section>

          {/* Module 3 */}
          <section id="module-3" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 03</span>
            </div>
            
            <div className="mb-12 border-b border-black/10 pb-8">
              <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-4">Advanced Quantitative Models</h2>
              <p className="text-neutral-600 text-lg max-w-3xl">
                To give you a true institutional edge, FlowDynamics provides supplementary models that combine with Gamma Levels to build a complete trading roadmap.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white border text-black border-black/10 p-8 flex flex-col md:flex-row gap-8 items-start shadow-sm mix-blend-multiply">
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-serif italic mb-2">Blind Spots Levels</h3>
                  <div className="w-12 h-1 bg-black my-4"></div>
                </div>
                <div className="md:w-2/3">
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    Blind Spots are hidden market reaction zones that traditional charting overlooks. They highlight crucial price levels where correlated assets (such as bonds, commodities, or the Dollar) heavily influence your target asset. They serve as excellent take-profit zones and help you avoid opening trades right into hidden institutional friction.
                  </p>
                </div>
              </div>

              <div className="bg-white border text-black border-black/10 p-8 flex flex-col md:flex-row gap-8 items-start shadow-sm mix-blend-multiply">
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-serif italic mb-2">Dark Pool Anomalies</h3>
                  <div className="w-12 h-1 bg-black my-4"></div>
                </div>
                <div className="md:w-2/3">
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    Off-exchange footprints tracking high-block institutional volume that bypasses the public lit order books. These dark pools act as immense structural support or resistance when the public price approaches. Monitoring these anomalies gives early warnings of potential trend reversals or major continuation legs before retail catches on.
                  </p>
                </div>
              </div>

              <div className="bg-white border text-black border-black/10 p-8 flex flex-col md:flex-row gap-8 items-start shadow-sm mix-blend-multiply">
                <div className="md:w-1/3">
                  <h3 className="text-2xl font-serif italic mb-2">Absolute Liquidity Voids</h3>
                  <div className="w-12 h-1 bg-black my-4"></div>
                </div>
                <div className="md:w-2/3">
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    Pinpoint exact price levels where institutional limit orders have completely evaporated. When the market enters a liquidity void, price accelerates violently due to a lack of friction. By mapping these hidden vacuums before they are filled, you can catch massive, high-R/R breakout momentum trades with razor-sharp precision long before retail volume even registers the move.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* Module 4 */}
          <section id="module-4" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 04</span>
            </div>
            
            <div className="mb-12 border-b border-black/10 pb-8">
              <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-4">The Options Flow Trading Playbook</h2>
              <p className="text-neutral-600 text-lg max-w-3xl">
                Actionable, step-by-step strategies based on the identified gamma environment.
              </p>
            </div>

            <div className="space-y-12">
              <StrategyCard 
                num="01"
                title="Positive Gamma Mean Reversion"
                env="The underlying price is trading ABOVE the HVL, and the Net GEX is positive."
                play="Expect a choppy, range-bound market because dealers are selling rallies and buying dips. Use mean-reversion strategies: fade (short) the market at the Core Resistance and buy bounces at the Put Support. Anticipate the price to 'pin' near these major strikes."
                color="emerald"
              />
               <StrategyCard 
                num="02"
                title="Negative Gamma Trend Following"
                env="The price drops BELOW the HVL, flipping the gamma regime to negative."
                play="Dealers are now forced to sell when the price drops, creating a feedback loop of volatility. Do not 'buy the dip' blindly. Switch to trend-following and momentum breakdown strategies, and widen stop-losses and profit targets to accommodate massive intraday swings."
                color="red"
              />
               <StrategyCard 
                num="03"
                title="1-Day Expected Move Fades"
                env="Price rapidly touches the 1-Day Min or 1-Day Max early in the session without a major news catalyst."
                play="Because the market stays inside this statistical range ~85% of the time, touching the boundary signals the market is overextended. Enter a reversal trade at the 1D Min/Max, and use the opposite expected move or secondary GEX levels as your take-profit target."
              />
               <StrategyCard 
                num="04"
                title="Intraday Gamma Scalping"
                env="High-volume intraday trading sessions."
                play="Map out the 0DTE Core Resistance, 0DTE Put Support, and GEX 1 / GEX 2 levels. Use these exact lines as highly precise intraday magnets to scalp small bounces or efficiently scale out of winning positions."
              />
            </div>
          </section>

          {/* Module 5 */}
          <section id="module-5" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 05</span>
            </div>
            
             <div className="mb-12 border-b border-black/10 pb-8">
              <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-4">Integrating the Data</h2>
              <p className="text-neutral-600 text-lg max-w-3xl">
                We deliver institutional models directly to your favorite charting software via API, eliminating guesswork.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6 pb-2 border-b border-black/10">Supported Platforms</h3>
                <p className="text-neutral-600 mb-6 text-sm">FlowDynamics natively integrates into the industry's best software:</p>
                <ul className="space-y-4">
                  {[
                    ['MotiveWave', 'Imports Gamma Levels, Blind Spots, and Expected Moves natively.'],
                    ['Quantower', 'Overlays options liquidity data right onto advanced order-flow software.']
                  ].map(([p, desc]) => (
                    <li key={p} className="flex gap-4 p-4 border border-black/10 bg-white shadow-sm">
                      <div className="mt-1"><Target size={18} className="opacity-50" /></div>
                      <div>
                        <div className="font-serif italic text-lg mb-1">{p}</div>
                        <div className="text-xs text-neutral-600">{desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-black text-white p-8 rounded-tr-[40px] shadow-sm relative flex flex-col h-full">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Monitor size={150} />
                </div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-4 bg-white/10 inline-block px-2 py-1 self-start">Feature</h3>
                <h3 className="text-2xl font-serif italic mb-4 relative z-10">The Power of Levels Conversion</h3>
                <div className="w-12 h-1 bg-white my-6 relative z-10"></div>
                <div className="text-neutral-300 leading-relaxed text-sm relative z-10 space-y-4 flex-1">
                  <p>
                    If you trade Futures (like ES or NQ), looking at futures volume alone is trading blind. FlowDynamics's "Levels Conversion" tool allows you to take the massive options data from indices (like SPX or NDX) and accurately overlay them onto your futures charts. 
                  </p>
                  <p>
                    By applying an <strong>Auto Ratio</strong> or <strong>Manual Ratio</strong>, you can perfectly align institutional SPX options flow onto your ES futures chart in real-time.
                  </p>
                  <div className="mt-6 p-4 border border-white/20 bg-white/5 rounded-sm">
                    <h4 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Why Not ETFs?</h4>
                    <p className="text-xs">
                      Levels conversion strictly applies to cash-settled Indices (like SPX and NDX) mapping to their respective Futures. ETFs (like SPY or QQQ) hold physical underlying shares and carry dividend payouts and early assignment risk. Because of these structural pricing differences, institutional options flow originating from an ETF cannot be mathematically mapped to a Futures contract with the precision required for institutional trading. We rely exclusively on the purest source: European-style Index Options.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Module 6 */}
          <section id="module-6" className="scroll-mt-10">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-1">Module 06</span>
            </div>
            
             <div className="mb-12 border-b border-black/10 pb-8">
              <h2 className="text-4xl md:text-5xl font-serif italic font-light leading-tight mb-4">Interactive Glossary</h2>
              <p className="text-neutral-600 text-lg max-w-3xl">
                A definitive reference for quantitative options trading terminology and market mechanics.
              </p>
            </div>

            <InteractiveGlossary />
          </section>

          {/* Footer */}
          <footer className="mt-10 pt-4 flex flex-col md:flex-row justify-between items-center text-[10px] pb-12 uppercase tracking-[0.2em] opacity-40 border-t border-black/10 gap-4">
            <span>© {new Date().getFullYear()} OptionsFlow Quantitative Research</span>
            <span>Confidential Institutional Models</span>
            <span>Page 042</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

// Subcomponents

function GlossaryCard({ title, subtitle, def, impact, color = 'black', idx = 0 }: { title: string, subtitle: string, def: string, impact: string, color?: 'black' | 'emerald' | 'red', idx?: number }) {
  const borderColors = {
    black: 'border-black',
    emerald: 'border-emerald-800',
    red: 'border-red-800 text-red-800'
  };
  const textColors = {
    black: 'opacity-50',
    emerald: 'text-emerald-800',
    red: 'text-red-800'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.3, ease: 'easeOut' } }}
      className={`p-5 border-l-4 ${borderColors[color]} bg-white shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex justify-between items-baseline mb-3">
        <h4 className="font-serif italic text-xl text-black">{title}</h4>
        <span className={`font-mono text-xs ${textColors[color]}`}>"{subtitle}"</span>
      </div>
      <div className="space-y-3">
        <p className="text-[13px] leading-snug text-neutral-600"><strong>Def:</strong> {def}</p>
        <p className="text-[13px] leading-snug text-neutral-600 border-t border-black/5 pt-2 italic transition-colors"><strong>Impact:</strong> {impact}</p>
      </div>
    </motion.div>
  );
}

function InteractiveGlossary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTerm, setActiveTerm] = useState(GLOSSARY_TERMS[0]);
  const [copied, setCopied] = useState(false);

  const filteredTerms = GLOSSARY_TERMS.filter(t => 
    t.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.def.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = () => {
    const textToCopy = `Term: ${activeTerm.term}\nDefinition: ${activeTerm.def}\nMarket Impact: ${activeTerm.impact}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid md:grid-cols-12 gap-10 items-start">
      <div className="md:col-span-5 flex flex-col">
        <div className="relative border-b border-black/20 pb-2 mb-4">
          <Search size={14} className="absolute left-0 top-1/2 -translate-y-1/2 opacity-40" />
          <input 
            type="text" 
            placeholder="Search glossary..." 
            className="w-full bg-transparent pl-7 pr-4 py-2 outline-none font-sans text-sm placeholder:opacity-50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1 max-h-[400px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin' }}>
          {filteredTerms.length === 0 && (
            <div className="text-sm text-neutral-400 italic py-4">No terms found.</div>
          )}
          <AnimatePresence mode="popLayout">
            {filteredTerms.map(t => (
              <motion.button 
                key={t.term} 
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                whileHover={{ x: 4, backgroundColor: 'rgba(0,0,0,0.03)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTerm(t)}
                className={`text-left p-4 border-l-2 relative overflow-hidden transition-all ${activeTerm.term === t.term ? 'border-black bg-black/[0.03]' : 'border-transparent'}`}
              >
                {activeTerm.term === t.term && (
                  <motion.div 
                    layoutId="activeGlossaryIndicator" 
                    className="absolute inset-y-0 left-0 w-1 bg-black" 
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`font-bold text-xs uppercase tracking-wider transition-colors ${activeTerm.term === t.term ? 'text-black' : 'text-neutral-500 hover:text-black'}`}>{t.term}</div>
                {t.subtitle && <div className="text-[10px] opacity-50 mt-1 italic font-serif">{t.subtitle}</div>}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="md:col-span-7 bg-white border border-black/10 p-8 shadow-sm relative group">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTerm.term}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-serif italic mb-2">{activeTerm.term}</h3>
                {activeTerm.subtitle && <p className="font-mono text-xs opacity-50">"{activeTerm.subtitle}"</p>}
              </div>
              <button 
                onClick={copyToClipboard}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors relative"
                title="Copy to clipboard"
              >
                {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} className="opacity-40 hover:opacity-100" />}
                {copied && (
                  <motion.span 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 whitespace-nowrap"
                  >
                    Copied!
                  </motion.span>
                )}
              </button>
            </div>
            
            <div className="space-y-6 text-sm">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 border-l-2 pl-2 border-black">Definition</div>
                <p className="text-neutral-600 leading-relaxed">{activeTerm.def}</p>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 border-l-2 pl-2 border-black">Market Impact</div>
                <p className="text-black font-medium leading-relaxed">{activeTerm.impact}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StrategyCard({ num, title, env, play, color = 'black' }: { num: string, title: string, env: string, play: string, color?: 'black' | 'emerald' | 'red' }) {
  const numberColors = {
    black: 'text-black/10',
    emerald: 'text-emerald-900/10',
    red: 'text-red-900/10'
  }
  return (
    <div className="relative pl-12 md:pl-20">
      <div className={`absolute left-0 top-0 text-[50px] font-serif italic ${numberColors[color]}`}>
        {num}
      </div>
      <h5 className="font-bold text-xs uppercase border-b border-black/10 pb-2 mb-4 tracking-wider">{title}</h5>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 border-l-2 pl-2 border-black">Environment</div>
          <p className="text-neutral-600 text-[13px] leading-relaxed italic">{env}</p>
        </div>
        <div>
           <div className="text-[10px] font-bold uppercase tracking-widest mb-2 border-l-2 pl-2 border-black">Strategy</div>
          <p className="text-black font-medium text-[13px] leading-relaxed">{play}</p>
        </div>
      </div>
    </div>
  );
}

