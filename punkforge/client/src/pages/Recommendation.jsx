import { CheckCircle, ShoppingCart, Cpu, MemoryStick, CircuitBoard, Wrench } from 'lucide-react';

export default function Recommendation() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 md:px-8 h-full">
      {/* Left Pane: Chat History */}
      <section className="hidden lg:flex flex-col w-1/3 max-w-sm bg-surface-container-low rounded-lg p-4 overflow-y-auto">
        <h3 className="font-headline text-lg text-primary mb-4 border-b border-outline-variant/30 pb-2">Analysis Log</h3>
        <div className="space-y-4 font-mono text-sm">
          {/* Log Item */}
          <div className="bg-surface-container-highest p-3 rounded-lg border border-outline-variant/15 hover:bg-surface-bright transition-colors duration-150">
            <div className="flex justify-between items-center mb-1">
              <span className="text-secondary text-xs">SYS_REQ: 4K_GAMING</span>
              <span className="text-on-surface-variant text-xs">10:42 AM</span>
            </div>
            <p className="text-on-surface">Targeting 120fps ultra preset. Analyzing bottleneck probabilities...</p>
          </div>
          {/* Log Item Active */}
          <div className="bg-surface-container-highest p-3 rounded-lg border border-primary/30 neon-glow-primary hover:bg-surface-bright transition-colors duration-150">
            <div className="flex justify-between items-center mb-1">
              <span className="text-primary text-xs">RESULT: OPTIMAL_MATCH</span>
              <span className="text-on-surface-variant text-xs">10:45 AM</span>
            </div>
            <p className="text-on-surface">Configuration found. CPU/GPU delta &lt; 2%. Thermal overhead acceptable.</p>
          </div>
          {/* Log Item */}
          <div className="bg-surface-container-highest p-3 rounded-lg border border-outline-variant/15 hover:bg-surface-bright transition-colors duration-150">
            <div className="flex justify-between items-center mb-1">
              <span className="text-on-surface-variant text-xs">USER_PARAM: BUDGET</span>
              <span className="text-on-surface-variant text-xs">10:41 AM</span>
            </div>
            <p className="text-on-surface">Constraint set: $2500 max. Adjusting RAM tier to compensate for GPU cost.</p>
          </div>
          {/* Log Item */}
          <div className="bg-surface-container-highest p-3 rounded-lg border border-outline-variant/15 hover:bg-surface-bright transition-colors duration-150">
            <div className="flex justify-between items-center mb-1">
              <span className="text-on-surface-variant text-xs">INIT_SCAN</span>
              <span className="text-on-surface-variant text-xs">10:40 AM</span>
            </div>
            <p className="text-on-surface">Connecting to market databases. Fetching real-time pricing data...</p>
          </div>
        </div>
      </section>

      {/* Right Pane: Recommendations */}
      <section className="flex-1 flex flex-col space-y-6">
        {/* Featured AI Recommendation */}
        <div className="relative bg-surface-container-low rounded-lg overflow-hidden group">
          <div className="absolute inset-0 z-0">
            <img
              alt="Cyberpunk stylized high-end PC interior"
              className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-300"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4h_5ogOylWhN9d4VYCf0IjNIDDTW-6SIc5u-s95329BPvrpkHzrzQzd2fXmkykwPwKJEsNIdR5h4KIQIl4Jj1L5pAG5BWaC5mqbm3sDCyPuO9B1_tCJVHeagXOBJBods3Nju5ReGl_lYP0P_-rsHu0AfRFrnjgtdZaV6Z2G5jQ108ztgl8KmLHg5Uf7LfHuPJgg5dBXbZyyLPZfAH7DtxPP15OTf83snMewCAW5siYIHbmHIXbiiSETKfAwrXfneM1IGnCp8xoNGQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/80 to-transparent"></div>
          </div>
          <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row justify-between items-end min-h-[300px]">
            <div className="mb-6 md:mb-0 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-highest/80 backdrop-blur-md rounded border border-primary/20 text-primary font-mono text-xs mb-4">
                <CheckCircle className="w-4 h-4" />
                AI VERIFIED BUILD
              </div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface mb-2 leading-none">THE NEBULA <br /><span className="text-primary">FORGE X-9</span></h1>
              <p className="text-on-surface-variant font-body mb-4">Optimized for maximum 4K fidelity. Zero-compromise thermal architecture.</p>
              <div className="flex flex-wrap gap-4 font-mono text-sm">
                <div className="bg-surface-container-highest/60 backdrop-blur-md px-3 py-2 rounded-lg border border-outline-variant/20">
                  <span className="block text-xs text-on-surface-variant mb-1">TOTAL_EST</span>
                  <span className="text-secondary font-bold">$2,499.00</span>
                </div>
                <div className="bg-surface-container-highest/60 backdrop-blur-md px-3 py-2 rounded-lg border border-outline-variant/20">
                  <span className="block text-xs text-on-surface-variant mb-1">TDP_DRAW</span>
                  <span className="text-on-surface font-bold">850W</span>
                </div>
              </div>
            </div>
            {/* Match Score Badge */}
            <div className="glass-panel border border-primary/30 rounded-lg p-6 flex flex-col items-center justify-center neon-glow-primary">
              <span className="text-xs font-mono text-primary mb-1">MATCH SCORE</span>
              <div className="font-headline text-5xl font-black text-primary">98<span className="text-2xl">%</span></div>
            </div>
          </div>
        </div>

        {/* Components Grid */}
        <div>
          <h3 className="font-headline text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-secondary" />
            CORE HARDWARE
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* GPU Card */}
            <div className="bg-surface-container-highest rounded-lg p-5 flex flex-col hover:bg-surface-bright hover:scale-[1.01] transition-all duration-150 border border-transparent hover:border-outline-variant/15 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full z-0"></div>
              <div className="relative z-10 flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">Graphics Processing</span>
                  <h4 className="font-headline text-lg font-bold text-on-surface mt-1">RTX 4080 SUPER</h4>
                </div>
                <CircuitBoard className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 font-mono text-sm text-on-surface-variant space-y-2 mb-6">
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>VRAM</span>
                  <span className="text-on-surface">16GB GDDR6X</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>Boost Clk</span>
                  <span className="text-on-surface">2550 MHz</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-secondary font-bold font-mono bg-secondary/10 px-2 py-1 rounded text-sm border border-secondary/20">$999.00</span>
                <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-sm hover:neon-glow-primary transition-shadow duration-150 flex items-center gap-1">
                  <ShoppingCart className="w-4 h-4" />
                  Buy
                </button>
              </div>
            </div>

            {/* CPU Card */}
            <div className="bg-surface-container-highest rounded-lg p-5 flex flex-col hover:bg-surface-bright hover:scale-[1.01] transition-all duration-150 border border-transparent hover:border-outline-variant/15 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full z-0"></div>
              <div className="relative z-10 flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">Central Processing</span>
                  <h4 className="font-headline text-lg font-bold text-on-surface mt-1">Ryzen 7 7800X3D</h4>
                </div>
                <Cpu className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 font-mono text-sm text-on-surface-variant space-y-2 mb-6">
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>Cores/Threads</span>
                  <span className="text-on-surface">8C / 16T</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>L3 Cache</span>
                  <span className="text-on-surface">96MB 3D V-Cache</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-secondary font-bold font-mono bg-secondary/10 px-2 py-1 rounded text-sm border border-secondary/20">$399.00</span>
                <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-sm hover:neon-glow-primary transition-shadow duration-150 flex items-center gap-1">
                  <ShoppingCart className="w-4 h-4" />
                  Buy
                </button>
              </div>
            </div>

            {/* RAM Card */}
            <div className="bg-surface-container-highest rounded-lg p-5 flex flex-col hover:bg-surface-bright hover:scale-[1.01] transition-all duration-150 border border-transparent hover:border-outline-variant/15 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full z-0"></div>
              <div className="relative z-10 flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">System Memory</span>
                  <h4 className="font-headline text-lg font-bold text-on-surface mt-1">Trident Z5 Neo RGB</h4>
                </div>
                <MemoryStick className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 font-mono text-sm text-on-surface-variant space-y-2 mb-6">
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>Capacity</span>
                  <span className="text-on-surface">32GB (2x16GB)</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-1">
                  <span>Speed/Lat</span>
                  <span className="text-on-surface">DDR5-6000 CL30</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-secondary font-bold font-mono bg-secondary/10 px-2 py-1 rounded text-sm border border-secondary/20">$119.00</span>
                <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-sm hover:neon-glow-primary transition-shadow duration-150 flex items-center gap-1">
                  <ShoppingCart className="w-4 h-4" />
                  Buy
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
