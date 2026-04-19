import { useState } from 'react';

export default function Build() {
  const [objective, setObjective] = useState('');
  const [budgetSelected, setBudgetSelected] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleObjectiveSelect = (obj) => {
    setObjective(obj);
  };

  const handleBudgetChange = () => {
    setBudgetSelected(true);
  };

  const handleFinalize = () => {
    if ((objective === 'Gaming' || objective === 'AI_Forge' || objective === 'Workstation') && budgetSelected) {
      setIsModalOpen(true);
    }
  };

  return (
    <div className="pt-8 pb-20 px-6 max-w-6xl mx-auto min-h-screen relative">
      {/* Configuration Wizard Header */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className="h-[1px] w-12 bg-secondary-container"></span>
          <span className="font-mono text-[10px] tracking-[0.3em] text-secondary-container font-bold uppercase">INITIATING_SEQUENCE</span>
        </div>
        <h1 className="font-headline text-5xl font-black italic tracking-tighter uppercase mb-4">New_Simulation</h1>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-bold text-sm">01</span>
            <span className="font-mono text-xs text-primary-container tracking-widest uppercase">Objective</span>
          </div>
          <div className="flex items-center gap-2 opacity-40">
            <span className="w-8 h-8 rounded-lg bg-surface-container-highest text-on-surface flex items-center justify-center font-bold text-sm border border-outline-variant/20">02</span>
            <span className="font-mono text-xs text-on-surface tracking-widest uppercase">Budget</span>
          </div>
          <div className="flex items-center gap-2 opacity-40">
            <span className="w-8 h-8 rounded-lg bg-surface-container-highest text-on-surface flex items-center justify-center font-bold text-sm border border-outline-variant/20">03</span>
            <span className="font-mono text-xs text-on-surface tracking-widest uppercase">Aesthetic</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <section className="lg:col-span-8 space-y-8">
          {/* Step 1: Objective Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Gaming Card */}
            <div
              onClick={() => handleObjectiveSelect('Gaming')}
              className={`group relative overflow-hidden rounded-xl ${objective === 'Gaming' ? 'bg-surface-container-highest border-primary-container shadow-[0_0_15px_rgba(0,242,255,0.15)]' : 'bg-surface-container-highest/40 border-outline-variant/10 hover:border-primary-container/40'} border transition-all duration-300 p-6 cursor-pointer`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>sports_esports</span>
              </div>
              <span className="material-symbols-outlined text-primary-container mb-4 block">sports_esports</span>
              <h3 className="font-headline text-xl font-bold uppercase mb-2">Gaming</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Prioritize Frame Rates, DLSS efficiency, and ultra-low latency response times.</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-[10px] text-primary-container">STRESS_LEVEL: HIGH</span>
                {objective === 'Gaming' ? <span className="material-symbols-outlined text-primary-container">check_circle</span> : <span className="material-symbols-outlined text-primary-container translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">chevron_right</span>}
              </div>
            </div>
            {/* AI Card */}
            <div
              onClick={() => handleObjectiveSelect('AI_Forge')}
              className={`group relative overflow-hidden rounded-xl ${objective === 'AI_Forge' ? 'bg-surface-container-highest border-primary-container shadow-[0_0_15px_rgba(0,242,255,0.15)]' : 'bg-surface-container-highest/40 border-outline-variant/10 hover:border-primary-container/40'} border transition-all duration-300 p-6 cursor-pointer`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <span className="material-symbols-outlined text-primary-container mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              <h3 className="font-headline text-xl font-bold uppercase mb-2">AI_Forge</h3>
              <p className="text-sm text-on-surface leading-relaxed">CUDA core optimization, VRAM capacity, and tensor-flow acceleration for neural networks.</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-[10px] text-primary-container">CORE_FOCUS: ACTIVE</span>
                {objective === 'AI_Forge' ? <span className="material-symbols-outlined text-primary-container">check_circle</span> : <span className="material-symbols-outlined text-primary-container translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">chevron_right</span>}
              </div>
            </div>
            {/* Productivity Card */}
            <div
              onClick={() => handleObjectiveSelect('Workstation')}
              className={`group relative overflow-hidden rounded-xl ${objective === 'Workstation' ? 'bg-surface-container-highest border-primary-container shadow-[0_0_15px_rgba(0,242,255,0.15)]' : 'bg-surface-container-highest/40 border-outline-variant/10 hover:border-primary-container/40'} border transition-all duration-300 p-6 cursor-pointer`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
              </div>
              <span className="material-symbols-outlined text-primary-container mb-4 block">terminal</span>
              <h3 className="font-headline text-xl font-bold uppercase mb-2">Workstation</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Multi-threaded performance for compiling, rendering, and complex CAD workloads.</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-[10px] text-primary-container">STABILITY: MAX</span>
                {objective === 'Workstation' ? <span className="material-symbols-outlined text-primary-container">check_circle</span> : <span className="material-symbols-outlined text-primary-container translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">chevron_right</span>}
              </div>
            </div>
          </div>

          {/* Step 2: Budget Section */}
          <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/5">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="font-headline text-2xl font-bold uppercase italic text-secondary-container">Budget_Constraints</h3>
                <p className="text-on-surface-variant text-sm mt-1">Define the thermal and financial threshold for the hardware stack.</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-3xl font-bold text-secondary-container">$4,250</span>
                <span className="block font-mono text-[10px] text-on-surface-variant">USD_CREDITS</span>
              </div>
            </div>
            <div className="relative py-6">
              <input
                onChange={handleBudgetChange}
                className="w-full h-1.5 bg-surface-container-highest rounded-full appearance-none cursor-pointer range-slider-custom"
                max="10000" min="1000" type="range" defaultValue="4250"
              />
              <div className="absolute top-1/2 left-0 w-[42%] h-1.5 bg-secondary-container -translate-y-1/2 pointer-events-none shadow-[0_0_10px_#ff571a]"></div>
            </div>
            <div className="flex justify-between font-mono text-[10px] text-on-surface-variant mt-2 uppercase tracking-widest">
              <span>Min_1k</span>
              <span>Performance_Baseline</span>
              <span>Max_Enthusiast</span>
            </div>
          </div>

          {/* Skeleton Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-container text-sm">sync</span>
              <span className="font-mono text-[10px] text-secondary-container uppercase tracking-widest">Running_Heuristic_Skeletons</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-24 skeleton-shimmer rounded-lg bg-surface-container opacity-50"></div>
              <div className="h-24 skeleton-shimmer rounded-lg bg-surface-container opacity-50"></div>
            </div>
          </div>
        </section>

        {/* Sidebar / Preview Panel */}
        <aside className="lg:col-span-4">
          <div className="bg-surface-container-highest rounded-xl p-6 sticky top-32 border-l-2 border-primary-container shadow-[20px_0_40px_rgba(0,242,255,0.02)]">
            <h4 className="font-headline font-black text-lg uppercase mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container">analytics</span>
              Live_Synthesis
            </h4>
            <div className="space-y-6">
              <div className="relative h-48 rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant/10">
                <img className="w-full h-full object-cover opacity-60 mix-blend-screen" alt="Preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB57c4ILy8zLVKYPXPn95zTcKqGyK720uKJKLAV7Dd8KRxFTxFtAfaISwOsbKTLie6SCghY1VfdqVWOXcYvvN9V3geqK7qzKnp1Y4Vvh2m9nZNkUtprUSCWD53QVIkpwHgyZTUvuUM86kK1PDrpv0uUoxDqu4Ri0bz7-SzclrGgUfPFCVPmf2ORIklpBPCX2D52mDXA8Pswyv9nqeFkBTNJ2ngfGhPWDjuLFfEZd7uQJKrEPf66LdlW5QyhVXuTixlU5ije3Tn1bq6Q" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-mono text-[10px] bg-primary-container text-on-primary px-2 py-0.5 rounded">RTX_4090_GEN_5</span>
                </div>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-outline-variant/10 pb-2">
                  <span className="text-on-surface-variant uppercase">Core_Target</span>
                  <span className="text-primary-container">AI_MODEL_TRAIN</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-2">
                  <span className="text-on-surface-variant uppercase">Thermal_Load</span>
                  <span className="text-secondary-container">84°C_NOMINAL</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-2">
                  <span className="text-on-surface-variant uppercase">Power_Draw</span>
                  <span className="text-on-surface">850W_PLATINUM</span>
                </div>
              </div>
              <button
                onClick={handleFinalize}
                className={`w-full ${objective && budgetSelected ? 'bg-primary-container hover:bg-primary-container/90 text-on-primary shadow-[0_0_20px_rgba(0,242,255,0.2)]' : 'bg-surface-container-low text-on-surface-variant cursor-not-allowed'} font-headline font-bold uppercase py-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95`}
              >
                Finalize_Simulation
                <span className="material-symbols-outlined">bolt</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Step 3 Overlay (Aesthetic Choice) */}
      <div className="mt-12">
        <h3 className="font-headline text-2xl font-bold uppercase mb-6">Step_03: Aesthetic_Preference</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Minimalist */}
          <div className="p-1 rounded-xl bg-gradient-to-br from-outline-variant/20 to-transparent hover:from-primary-container/40 transition-all group">
            <div className="bg-surface-container-lowest p-6 rounded-[10px] h-full">
              <div className="w-full aspect-video bg-surface-container rounded mb-4 overflow-hidden border border-outline-variant/5">
                <img className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 transition-opacity" alt="Minimalist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIEI4XL09qw9o09JpbChYtn1uSvDPyzipy9Splbne22Hf8odlQ8i8ZEUM9OdUwTf-7Zq0F0jcK-MynJEctF99SOFefakzHpvIz98_iuG31JQWTPJWiyGZ6vMV_1XC9ltdwTz_sIy5VTVwNKYD5U_llaQGQK936z0QZnXg8nd8-kE1JgCVE81MFQ2JE_z08S4SrnHTxpWwCo8TRE1SA3t0fL3gq2TuIKRsi3pBRM_8A0SOocT2epy19YOZUTUA0yzAfoLAa_QfttOJH" />
              </div>
              <h4 className="font-headline font-bold uppercase">Minimalist</h4>
              <p className="text-xs text-on-surface-variant mt-2">Zero-glow. Obsidian matte finishes. Silent operation profiles.</p>
            </div>
          </div>
          {/* RGB Overload */}
          <div className="p-1 rounded-xl bg-gradient-to-br from-outline-variant/20 to-transparent border-primary-container/20 border hover:from-primary-container/40 transition-all group shadow-[0_0_30px_rgba(0,242,255,0.05)]">
            <div className="bg-surface-container-lowest p-6 rounded-[10px] h-full">
              <div className="w-full aspect-video bg-surface-container rounded mb-4 overflow-hidden border border-outline-variant/5">
                <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="RGB" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeh_5BGWKjY27zdg288xU7l6RTCCZjOtvoKugfpqnESpNz2l0kit6f3vlc2Ix4UYKW6UvZbUf1N32Z25CY1Hh5qiAevkHKUMlNWmzka_cGLZ-P7wM34uQia2Jr3vEMWac9KxkPsS3R8YQFiLF8G8oS-HrrNR6dsUE9hTRL9uy6JoiPRwrLCNotRXJFJXOG6HLaDEfdL1tv3qdaAOh3axZOTmddzpScE9v7QeTJpNZCHzHCNT01ZrBhfqVojgG-2DAAhvsSk_yK8jb4" />
              </div>
              <h4 className="font-headline font-bold uppercase text-primary-container">RGB_Overload</h4>
              <p className="text-xs text-on-surface-variant mt-2">Full spectral control. 16.8M colors. Sync with ambient light arrays.</p>
            </div>
          </div>
          {/* Industrial */}
          <div className="p-1 rounded-xl bg-gradient-to-br from-outline-variant/20 to-transparent hover:from-secondary-container/40 transition-all group">
            <div className="bg-surface-container-lowest p-6 rounded-[10px] h-full border border-secondary-container/10">
              <div className="w-full aspect-video bg-surface-container rounded mb-4 overflow-hidden border border-outline-variant/5">
                <img className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity" alt="Industrial" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYFOIuJo_Tg-PbVusWmgn_xWS248ey3Jthqib3HHEjNG24kDdrsM7rUypN4Zkc9eMI9QEJntbxE3KO7U5xCGJDAnNscagOUmTy9ktTQ9zdDXSz9VCMe6ONZH7vLT0kgzEVPSEn2bRyEHMN3z2wMnYBgQoRLIbGveDOrobC39VueufVDn97mKeWqM-qIk2Gp5RbwZj6HS43ZDL8e5a4eENX_6wmEoUUN0Mil8hpH-CI-Oz83DdPPu6Ek83rYXdnV9oNqG5W1IEER_Qr" />
              </div>
              <h4 className="font-headline font-bold uppercase text-secondary-container">Industrial</h4>
              <p className="text-xs text-on-surface-variant mt-2">Exposed heat pipes. Raw aluminum. Heavy-duty mechanical toggle switches.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar for Mobile */}
      <div className="md:hidden fixed bottom-16 left-0 w-full bg-surface-container-highest border-t border-outline-variant/10 p-4 flex justify-between items-center z-50">
        <div className="flex flex-col">
          <span className="font-mono text-[10px] text-on-surface-variant">CURRENT_SUM:</span>
          <span className="font-headline font-bold text-secondary-container">$4,250</span>
        </div>
        <button className="bg-primary-container text-on-primary px-6 py-2 rounded font-headline font-bold uppercase text-sm active:scale-95 transition-transform">
          Next_Step
        </button>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#131313]/90 backdrop-blur-sm p-4">
          <div className="bg-surface-container-highest rounded-xl border border-primary-container p-8 max-w-2xl w-full relative shadow-[0_0_30px_rgba(0,242,255,0.15)]">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-outline hover:text-primary-container"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h2 className="text-3xl font-headline font-bold uppercase text-primary-container mb-6">Simulation Complete</h2>
            <div className="space-y-4 mb-8">
              <div className="bg-surface-container-lowest p-4 rounded border border-outline-variant/20">
                <span className="text-xs font-mono text-outline uppercase block mb-1">Selected Objective</span>
                <span className="text-lg font-headline text-white">{objective}</span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded border border-outline-variant/20">
                <span className="text-xs font-mono text-outline uppercase block mb-1">Hardware Constraints</span>
                <span className="text-sm font-mono text-on-surface-variant">Optimal specs found within parameters.</span>
              </div>
            </div>
            <button className="w-full bg-secondary-container text-white font-headline font-bold uppercase py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#ff6a33] transition-colors shadow-[0_0_15px_rgba(255,87,26,0.3)]">
              <span className="material-symbols-outlined">chat</span>
              Discuss with Architect Bot
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
