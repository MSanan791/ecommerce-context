export default function Analyze() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-5xl font-headline font-black tracking-tighter uppercase italic text-on-background">
            SYSTEM_<span className="text-primary-container">ANALYZE</span>
          </h1>
          <p className="font-mono text-xs text-outline mt-2 tracking-[0.2em]">CROSS-COMPONENT_BENCHMARK_PROTOCOL // ACTIVE</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-high px-4 py-2 rounded border-l-2 border-primary-container">
            <span className="block font-mono text-[10px] text-outline">LATENCY</span>
            <span className="font-mono font-bold text-primary-container">0.002ms</span>
          </div>
          <div className="bg-surface-container-high px-4 py-2 rounded border-l-2 border-secondary-container">
            <span className="block font-mono text-[10px] text-outline">THROUGHPUT</span>
            <span className="font-mono font-bold text-secondary-container">124 GB/s</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Radar Performance Chart */}
        <div className="lg:col-span-8 bg-surface-container-low rounded-xl p-6 radar-grid border border-outline-variant/10 relative overflow-hidden">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h3 className="font-headline text-xl font-bold uppercase italic">Kinetic_Performance_Map</h3>
              <p className="font-mono text-[10px] text-outline">MULTI-AXIS COMPONENT EVALUATION</p>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 font-mono text-[10px] text-primary-container bg-primary-container/10 px-2 py-1 rounded">
                <span className="w-2 h-2 rounded-full bg-primary-container"></span> UNIT_A
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] text-secondary-container bg-secondary-container/10 px-2 py-1 rounded">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span> UNIT_B
              </span>
            </div>
          </div>
          <div className="h-[400px] flex items-center justify-center relative">
            {/* Simulated Radar Chart Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 border border-primary-container/20 rounded-full animate-pulse"></div>
              <div className="w-48 h-48 border border-primary-container/30 rounded-full absolute"></div>
              <div className="w-24 h-24 border border-primary-container/40 rounded-full absolute"></div>
            </div>
            <svg className="w-full h-full relative z-10" viewBox="0 0 100 100">
              <path d="M50 10 L85 30 L90 70 L50 90 L10 70 L15 30 Z" fill="rgba(0, 242, 255, 0.2)" stroke="#00F2FF" strokeWidth="0.5"></path>
              <path d="M50 25 L75 40 L70 75 L50 80 L30 75 L25 40 Z" fill="rgba(255, 77, 0, 0.2)" stroke="#FF4D00" strokeWidth="0.5"></path>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="0.2" x1="50" x2="50" y1="50" y2="5"></line>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="0.2" x1="50" x2="95" y1="50" y2="35"></line>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="0.2" x1="50" x2="85" y1="50" y2="85"></line>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="0.2" x1="50" x2="15" y1="50" y2="85"></line>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="0.2" x1="50" x2="5" y1="50" y2="35"></line>
            </svg>
            <span className="absolute top-4 font-mono text-[10px] text-outline">STABILITY</span>
            <span className="absolute right-4 top-1/3 font-mono text-[10px] text-outline">THERMALS</span>
            <span className="absolute right-12 bottom-12 font-mono text-[10px] text-outline">SPEED</span>
            <span className="absolute left-12 bottom-12 font-mono text-[10px] text-outline">CACHE</span>
            <span className="absolute left-4 top-1/3 font-mono text-[10px] text-outline">EFFICIENCY</span>
          </div>
        </div>

        {/* Power Efficiency Bar Chart */}
        <div className="lg:col-span-4 bg-surface-container-highest rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-headline text-xl font-bold uppercase italic">Efficiency_Load</h3>
            <p className="font-mono text-[10px] text-outline mb-8">WATTS PER OPS / THERMAL CEILING</p>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-on-surface">UNIT_A_CORE</span>
                  <span className="text-primary-container">98.4%</span>
                </div>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container w-[98.4%] shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-on-surface">UNIT_B_CORE</span>
                  <span className="text-secondary-container">82.1%</span>
                </div>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-container w-[82.1%] shadow-[0_0_10px_rgba(255,77,0,0.5)]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-on-surface">SYSTEM_BUS</span>
                  <span className="text-outline">64.0%</span>
                </div>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-outline w-[64%]"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-outline-variant/10">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <span className="block font-mono text-[24px] font-black text-on-background">412</span>
                <span className="font-mono text-[10px] text-outline uppercase tracking-widest">Efficiency_Rank</span>
              </div>
              <div className="text-center">
                <span className="block font-mono text-[24px] font-black text-secondary-container">A+</span>
                <span className="font-mono text-[10px] text-outline uppercase tracking-widest">Kinetic_Grade</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Drag & Drop Compare Tool */}
      <section className="bg-surface-container rounded-xl p-8 border border-primary-container/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h2 className="font-headline text-3xl font-black italic uppercase tracking-tighter">Compare_Engine</h2>
            <p className="font-mono text-xs text-outline mt-1">DRAG COMPONENTS TO COMPARE RAW SCHEMATICS</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-surface-container-highest hover:bg-surface-bright text-on-surface px-6 py-2 rounded font-mono text-[10px] transition-all">SAVE_SIMULATION</button>
            <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded font-mono text-[10px] font-bold shadow-[0_0_15px_rgba(0,242,255,0.3)] transition-all active:scale-95">EXPORT_LOG</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-outline-variant/20 rounded-xl overflow-hidden border border-outline-variant/20">
          {/* Component A Slot */}
          <div className="bg-surface-container-lowest p-8 relative group">
            <div className="absolute top-4 right-4 flex gap-2">
              <span className="material-symbols-outlined text-outline group-hover:text-primary-container transition-colors cursor-pointer">drag_indicator</span>
              <span className="material-symbols-outlined text-outline hover:text-error cursor-pointer">close</span>
            </div>
            <div className="flex gap-6 mb-8">
              <img className="w-32 h-32 object-cover rounded-lg border border-primary-container/20 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl" alt="GPU" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoLamkNdcpMsqRv5RO7GWzCgqz74hlCYcuB7wNZgXJFSOBYnP6rfyl2eXY_vT7pFPlesBN-VLX0UddelxmQZKnegPwOERqdZfdkP1Xt4iyMSNTV2dqaj1rbYwo9dtG1BE4aU9ciw5fChhXSW5t3taKW0TyOkw3eE2hDa7wh--IMzsMYdVUMnM76mq1Lwz5PjSapjFr_sUWHzI29RZX8nsPLm8WWFpbe3mxuP1C9fdSpC42_fk5l1h4Qz-EcF7_JdDbSbHR4HXkSNLQ" />
              <div>
                <h4 className="font-headline text-2xl font-bold text-primary-container">KINETIC_X1 // ALPHA</h4>
                <span className="inline-block bg-primary-container/10 text-primary-container font-mono text-[10px] px-2 py-0.5 mt-2">ACTIVE_SLOT_01</span>
                <div className="flex items-center gap-2 mt-4 text-outline font-mono text-xs">
                  <span className="material-symbols-outlined text-sm">schedule</span> LAST_SYNC: 04:00s AGO
                </div>
              </div>
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CLOCK_SPEED</span>
                <span className="text-center text-primary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">5.82 GHz</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CORES_THREADS</span>
                <span className="text-center text-primary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">16 / 32</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">TDP_MAX</span>
                <span className="text-center text-primary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">125W</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">DIE_PROCESS</span>
                <span className="text-center text-primary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">4nm FINFET</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CACHE_L3</span>
                <span className="text-center text-primary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">64 MB</span>
              </div>
            </div>
          </div>
          {/* Component B Slot */}
          <div className="bg-surface-container-lowest p-8 relative group">
            <div className="absolute top-4 right-4 flex gap-2">
              <span className="material-symbols-outlined text-outline group-hover:text-secondary-container transition-colors cursor-pointer">drag_indicator</span>
              <span className="material-symbols-outlined text-outline hover:text-error cursor-pointer">close</span>
            </div>
            <div className="flex gap-6 mb-8">
              <img className="w-32 h-32 object-cover rounded-lg border border-secondary-container/20 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl" alt="Chip" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4haU6YxJndSIsZkr6y0Ei9qB2hDuaF95bSFgITvAnEiUqevAoLs8jxv3x1fV3_y1V0LM0YXuLGEu5zdQD-dk9E8vkoBmtIIs_1OxmrJeDPIEUSr87WpyqxkwSEmEKtvpIw4jN144xT_bnLWdB8uRtVloq7SISZl1FTkhjOqzcCWui-MJ8rv4wGlsAfzBO0ovRv_2BrOttd0DLxkWs-XTE7OiU2ESTjrGsBQ8yMaLDZHfsGtwoQ2AyHGvxr9y5E0VTFDhmYN9Zcpwu" />
              <div>
                <h4 className="font-headline text-2xl font-bold text-secondary-container">NOVA_CORE // OMEGA</h4>
                <span className="inline-block bg-secondary-container/10 text-secondary-container font-mono text-[10px] px-2 py-0.5 mt-2">ACTIVE_SLOT_02</span>
                <div className="flex items-center gap-2 mt-4 text-outline font-mono text-xs">
                  <span className="material-symbols-outlined text-sm">schedule</span> LAST_SYNC: 12:45s AGO
                </div>
              </div>
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CLOCK_SPEED</span>
                <span className="text-center text-secondary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">5.40 GHz</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CORES_THREADS</span>
                <span className="text-center text-secondary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">24 / 48</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">TDP_MAX</span>
                <span className="text-center text-secondary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">250W</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">DIE_PROCESS</span>
                <span className="text-center text-secondary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">5nm TSMC</span>
              </div>
              <div className="spec-grid border-b border-outline-variant/10 pb-2 flex justify-between">
                <span className="text-outline flex-1">CACHE_L3</span>
                <span className="text-center text-secondary-container px-4">::</span>
                <span className="text-right text-on-surface flex-1">128 MB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Floating Analysis HUD */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-high/50 backdrop-blur-md p-4 rounded-xl border-l-4 border-primary-container">
          <h5 className="font-headline font-bold text-sm uppercase italic mb-2">Analysis_Insight_01</h5>
          <p className="text-xs text-on-surface-variant leading-relaxed">UNIT_A shows superior single-core instruction throughput in low-latency environments. Ideal for simulation staging.</p>
        </div>
        <div className="bg-surface-container-high/50 backdrop-blur-md p-4 rounded-xl border-l-4 border-secondary-container">
          <h5 className="font-headline font-bold text-sm uppercase italic mb-2">Analysis_Insight_02</h5>
          <p className="text-xs text-on-surface-variant leading-relaxed">UNIT_B provides significant multi-threaded scaling for heavy-load rendering and deep-learning cycles. Thermal warning active.</p>
        </div>
        <div className="bg-surface-container-high/50 backdrop-blur-md p-4 rounded-xl border-l-4 border-outline">
          <h5 className="font-headline font-bold text-sm uppercase italic mb-2">System_Recommendation</h5>
          <p className="text-xs text-on-surface-variant leading-relaxed">Deploy KINETIC_X1 as primary logic controller; reserve NOVA_CORE for asynchronous data processing.</p>
        </div>
      </div>
    </div>
  );
}
