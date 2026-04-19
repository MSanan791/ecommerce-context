import { TrendingUp, X, ShoppingCart, Activity, ArrowRightLeft, Bot, CircuitBoard, Plus, Minus, ArrowUp } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="h-full relative overflow-hidden flex-1">
      {/* Background Content (Simulated underlying page) */}
      <main className="h-full cyber-grid opacity-30 pointer-events-none">
        <div className="p-8">
          <h1 className="text-4xl font-headline font-bold text-on-surface mb-8">MARKET ANALYSIS</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-high h-64 rounded-lg"></div>
            <div className="bg-surface-container-high h-64 rounded-lg"></div>
            <div className="bg-surface-container-high h-64 rounded-lg"></div>
          </div>
        </div>
      </main>

      {/* Slide-over Modal */}
      <div className="absolute inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm transition-opacity"></div>

        {/* Panel */}
        <section className="relative w-full max-w-2xl h-full bg-surface-container-low cyber-grid shadow-2xl flex flex-col transition-transform translate-x-0 outline outline-1 outline-outline-variant/15 glass-hud overflow-hidden">

          {/* Modal Header */}
          <header className="flex items-start justify-between px-8 py-6 bg-surface-container-highest/50 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-1 bg-primary-container/10 text-primary-fixed font-mono text-[10px] uppercase rounded outline outline-1 outline-primary-container/20 tracking-wider">GPU</span>
                <span className="px-2 py-1 bg-secondary-container/10 text-secondary font-mono text-[10px] uppercase rounded outline outline-1 outline-secondary-container/20 tracking-wider flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> HIGH DEMAND
                </span>
              </div>
              <h2 className="text-4xl font-headline font-bold text-on-surface tracking-tight leading-none uppercase">NVIDIA RTX 4090</h2>
              <p className="text-on-surface-variant font-mono text-xs mt-2">ID: NV-9904-X | ARCH: ADA LOVELACE</p>
            </div>
            <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-bright/50">
              <X className="w-6 h-6" />
            </button>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 pb-32">

            {/* Hero Metric Container */}
            <div className="flex gap-6 items-end">
              <div className="bg-surface-container-highest p-6 rounded-lg outline outline-1 outline-outline-variant/15 flex-1 relative overflow-hidden group hover:bg-surface-bright transition-colors duration-150">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors"></div>
                <p className="font-mono text-sm text-on-surface-variant mb-1">CURRENT MARKET VALUE</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-5xl font-bold text-primary-container tracking-tighter">$1,899.99</span>
                  <span className="font-mono text-sm text-secondary-container bg-secondary-container/10 px-2 py-0.5 rounded flex items-center">
                    <ArrowUp className="w-3 h-3 mr-1" /> +4.2%
                  </span>
                </div>
              </div>
              <button className="h-16 px-8 bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-container font-headline font-bold text-lg rounded-lg neon-glow-primary hover:brightness-110 transition-all duration-150 active:scale-95 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> ACQUIRE
              </button>
            </div>

            {/* Price History Chart (CSS Simulated Line Chart) */}
            <section className="bg-surface-container-lowest p-6 rounded-lg outline outline-1 outline-outline-variant/15">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline text-lg font-bold text-on-surface uppercase tracking-wide flex items-center gap-2">
                  <Activity className="text-primary-container w-5 h-5" /> Price History
                </h3>
                <div className="flex gap-2">
                  <button className="font-mono text-[10px] px-3 py-1 bg-surface-bright text-on-surface rounded">1W</button>
                  <button className="font-mono text-[10px] px-3 py-1 bg-primary-container/20 text-primary-container outline outline-1 outline-primary-container/30 rounded">1M</button>
                  <button className="font-mono text-[10px] px-3 py-1 bg-surface-bright text-on-surface rounded">1Y</button>
                </div>
              </div>
              <div className="h-48 relative w-full border-l border-b border-outline-variant/30 flex items-end px-2 pb-2 pt-8">
                {/* Y-axis labels */}
                <div className="absolute left-[-45px] top-0 h-full flex flex-col justify-between text-right font-mono text-[10px] text-on-surface-variant py-2">
                  <span>$2K</span>
                  <span>$1.8K</span>
                  <span>$1.6K</span>
                </div>
                {/* Simulated Chart Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pl-2 pb-2 pt-8">
                  <div className="w-full border-t border-outline-variant/10"></div>
                  <div className="w-full border-t border-outline-variant/10"></div>
                  <div className="w-full border-t border-outline-variant/10"></div>
                </div>
                {/* Data Points & Lines (CSS Magic) */}
                <div className="relative w-full h-full flex items-end justify-between px-4 z-10">
                  {/* Point 1 */}
                  <div className="w-2 h-2 rounded-full bg-[#00F2FF] shadow-[0_0_8px_#00F2FF] absolute bottom-[30%] left-[10%] group cursor-crosshair">
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface-container-highest px-2 py-1 text-[10px] font-mono text-on-surface rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap outline outline-1 outline-outline-variant/20 z-20">$1,650</div>
                  </div>
                  {/* SVG Line connector simulation for robust visual */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <path d="M 10% 70% L 30% 80% L 50% 50% L 70% 20% L 90% 10%" fill="none" stroke="#00F2FF" strokeOpacity="0.5" strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
                    <path d="M 10% 60% L 30% 50% L 50% 60% L 70% 40% L 90% 30%" fill="none" stroke="#FF4D00" strokeDasharray="4 4" strokeOpacity="0.3" strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
                  </svg>
                  {/* Point 2 */}
                  <div className="w-2 h-2 rounded-full bg-[#00F2FF] shadow-[0_0_8px_#00F2FF] absolute bottom-[20%] left-[30%] group cursor-crosshair"></div>
                  {/* Point 3 */}
                  <div className="w-2 h-2 rounded-full bg-[#00F2FF] shadow-[0_0_8px_#00F2FF] absolute bottom-[50%] left-[50%] group cursor-crosshair"></div>
                  {/* Point 4 (Spike) */}
                  <div className="w-2 h-2 rounded-full bg-[#FF4D00] shadow-[0_0_12px_#FF4D00] absolute bottom-[80%] left-[70%] group cursor-crosshair z-20">
                    <div className="absolute w-8 h-8 rounded-full bg-[#FF4D00]/20 animate-ping -left-3 -top-3"></div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface-container-highest px-2 py-1 text-[10px] font-mono text-[#FF4D00] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap outline outline-1 outline-[#FF4D00]/30 z-20">$1,950 (PEAK)</div>
                  </div>
                  {/* Point 5 */}
                  <div className="w-3 h-3 rounded-full bg-primary-container shadow-[0_0_15px_#00F2FF] absolute bottom-[90%] left-[90%] group cursor-crosshair z-20 outline outline-2 outline-surface">
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-surface-container-highest px-2 py-1 text-[10px] font-mono text-primary-container rounded whitespace-nowrap outline outline-1 outline-primary-container/30 z-20">$1,899.99</div>
                  </div>
                </div>
                {/* X-axis labels */}
                <div className="absolute bottom-[-25px] left-0 w-full flex justify-between px-4 font-mono text-[10px] text-on-surface-variant">
                  <span>AUG</span>
                  <span>SEP</span>
                  <span>OCT</span>
                  <span>NOV</span>
                  <span className="text-primary-fixed font-bold">DEC</span>
                </div>
              </div>
            </section>

            {/* Bento Grid: AI Insights & Specs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* AI Insights Panel */}
              <section className="bg-surface-container-highest rounded-lg p-6 outline outline-1 outline-outline-variant/15 relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Bot className="w-16 h-16 text-primary" />
                </div>
                <h3 className="font-headline text-sm font-bold text-primary-container uppercase tracking-widest flex items-center gap-2 mb-4 z-10">
                  <Bot className="w-4 h-4" /> AI Insights
                </h3>
                <div className="space-y-4 z-10 flex-1">
                  <div className="bg-surface-container-lowest/50 p-3 rounded border-l-2 border-primary-container">
                    <h4 className="font-mono text-[10px] text-on-surface-variant mb-1 uppercase">Pros</h4>
                    <ul className="font-body text-sm text-on-surface space-y-1">
                      <li className="flex items-start gap-2"><Plus className="text-primary-container w-3 h-3 mt-1" /> Unmatched rasterization performance</li>
                      <li className="flex items-start gap-2"><Plus className="text-primary-container w-3 h-3 mt-1" /> Superior DLSS 3 frame generation</li>
                      <li className="flex items-start gap-2"><Plus className="text-primary-container w-3 h-3 mt-1" /> 24GB VRAM handles extreme 4K workloads</li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-lowest/50 p-3 rounded border-l-2 border-secondary-container">
                    <h4 className="font-mono text-[10px] text-on-surface-variant mb-1 uppercase">Cons</h4>
                    <ul className="font-body text-sm text-on-surface space-y-1">
                      <li className="flex items-start gap-2"><Minus className="text-secondary-container w-3 h-3 mt-1" /> Extremely high power draw (450W TDP)</li>
                      <li className="flex items-start gap-2"><Minus className="text-secondary-container w-3 h-3 mt-1" /> Massive physical footprint (3-4 slots)</li>
                      <li className="flex items-start gap-2"><Minus className="text-secondary-container w-3 h-3 mt-1" /> Requires ATX 3.0 PSU for native 12VHPWR</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Technical Specs Table */}
              <section className="bg-surface-container-highest rounded-lg outline outline-1 outline-outline-variant/15 p-6 flex flex-col">
                <h3 className="font-headline text-sm font-bold text-on-surface uppercase tracking-widest flex items-center gap-2 mb-4">
                  <CircuitBoard className="w-4 h-4 text-on-surface-variant" /> Raw Specs
                </h3>
                <div className="flex-1">
                  <table className="w-full text-left font-mono text-xs">
                    <tbody>
                      <tr className="border-b border-outline-variant/10 hover:bg-surface-bright/30 transition-colors">
                        <td className="py-3 text-on-surface-variant w-1/3">CUDA Cores</td>
                        <td className="py-3 text-on-surface text-right font-bold">16,384</td>
                      </tr>
                      <tr className="border-b border-outline-variant/10 hover:bg-surface-bright/30 transition-colors">
                        <td className="py-3 text-on-surface-variant w-1/3">Boost Clock</td>
                        <td className="py-3 text-primary-fixed text-right">2.52 GHz</td>
                      </tr>
                      <tr className="border-b border-outline-variant/10 hover:bg-surface-bright/30 transition-colors">
                        <td className="py-3 text-on-surface-variant w-1/3">Memory</td>
                        <td className="py-3 text-on-surface text-right">24 GB GDDR6X</td>
                      </tr>
                      <tr className="border-b border-outline-variant/10 hover:bg-surface-bright/30 transition-colors">
                        <td className="py-3 text-on-surface-variant w-1/3">Memory Bus</td>
                        <td className="py-3 text-on-surface text-right">384-bit</td>
                      </tr>
                      <tr className="hover:bg-surface-bright/30 transition-colors">
                        <td className="py-3 text-on-surface-variant w-1/3">TDP</td>
                        <td className="py-3 text-secondary-container text-right font-bold">450 W</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

          </div>

          {/* Sticky Bottom Footer/Actions */}
          <footer className="absolute bottom-0 w-full p-6 bg-surface-container-highest/80 backdrop-blur-md border-t border-outline-variant/10 flex justify-between items-center z-10">
            <div className="flex items-center gap-2 text-on-surface-variant font-mono text-[10px]">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              DATA SYNCED: JUST NOW
            </div>
            <button className="px-6 py-2 bg-surface-bright/40 text-on-surface font-body text-sm rounded hover:bg-surface-bright transition-colors outline outline-1 outline-outline-variant/30 glass-hud flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4" /> COMPARE
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
}
