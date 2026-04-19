export default function Market() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 pb-12">
      <section className="mb-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-primary-container font-mono text-sm tracking-widest uppercase block mb-2">// PRIORITY_ASSETS</span>
            <h2 className="text-4xl font-headline font-extrabold uppercase tracking-tighter">Trending Hardware</h2>
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-outline-variant rounded-lg hover:border-primary-container transition-all"><span className="material-symbols-outlined">chevron_left</span></button>
            <button className="p-2 border border-outline-variant rounded-lg hover:border-primary-container transition-all"><span className="material-symbols-outlined">chevron_right</span></button>
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 -mx-2 px-2">
          {/* Carousel Item 1 */}
          <div className="min-w-[400px] h-[260px] relative rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" alt="GPU" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa2CcP-mgeKizvZGrqhrOu4Sfl9lCz2ECCUp1HO5Bu1olZzzO9ErvXZJaDYDwogkhnkCWZ-84nGvyF-1Hilzs3nvIzOIieQyIgtlor698qxQ4hyVFaM2KZkTaPC6WkjvfaaKy0eC31SxXD4GxCmQjWC46Z3laA32lgibPw9k8DX4e8_gsm903MPpHaG_eLYeS5c7kfaDnXeeCdRC12CDVWm-YiMu9HSn14ntOpJ-4hmZtPLywlhoyjyDhh5_mzb_rtFAfw3dNN_RfE" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-secondary-container text-white text-[10px] font-mono rounded uppercase">Limited Release</span>
                <span className="px-2 py-0.5 bg-surface-container-highest text-[#00F2FF] text-[10px] font-mono rounded uppercase">GEN_5</span>
              </div>
              <h3 className="text-2xl font-headline font-bold uppercase mb-1">X-Forged Quantum RTX</h3>
              <p className="text-gray-400 text-sm mb-4">Hyper-threaded neuro-processing core.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold text-primary-container">1.240.00 ETH</span>
                <button className="px-6 py-2 bg-primary-container text-on-primary-container font-bold text-xs uppercase rounded hover:bg-white transition-colors">Acquire</button>
              </div>
            </div>
          </div>
          {/* Carousel Item 2 */}
          <div className="min-w-[400px] h-[260px] relative rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" alt="RAM" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUxVhKobvVr9DjM-AXJkmm2I319rxR54rFgmyUayCNd4qS1deKP9iTkKsxdVN1rpAlHFZ35jPLiOatDGKRGqY_xdhlqAFEbc8fE4fnxSGKvimNgdF95Y2BAF173i5SGhHqje1cEZf7KUH4FiZSqdIJycgwG0auJ4Cabm9Nx_sIGjc1vphd_ZTyhdmZ5U4Vf3HwbadV131VzZn1Jbd2NYy0ceNaj7kIVsJQfYPdVElXIgAQuBC8vHzLJJDMKliYcgQmhTYPh2Hw-L5V" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-primary-container/20 text-primary-container text-[10px] font-mono rounded uppercase">High Demand</span>
              </div>
              <h3 className="text-2xl font-headline font-bold uppercase mb-1">Obsidian Flux 128GB</h3>
              <p className="text-gray-400 text-sm mb-4">Zero-latency data pipeline architecture.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold text-primary-container">450.00 ETH</span>
                <button className="px-6 py-2 bg-primary-container text-on-primary-container font-bold text-xs uppercase rounded hover:bg-white transition-colors">Acquire</button>
              </div>
            </div>
          </div>
          {/* Carousel Item 3 */}
          <div className="min-w-[400px] h-[260px] relative rounded-xl overflow-hidden group">
            <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" alt="SSD" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnWs1Tcer4UeQuDik2r36RnluH74aMRABXEHB94x0XPPj-WJhYjrK3ZgOgPT_gzV-LlW2yPp8KIeegNtHH3RrFlfzanNsTpLlxGCjbVcrGcCsxvELmPJAvtGyKCRrlppHKAnxm-2kynzdy9CesDWN30S2zw_euIn3WWdVs9aVGT0zzR91gMR4MZRHQD-RRciO3ywOFe_xX6bisfCGlJGVEKyO6IHm1CbGWGukI6VePLG4NkF99U-ZKC74m5uIHGGUNu0rO8fIEnd4C" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-surface-container-highest text-secondary text-[10px] font-mono rounded uppercase">New Stock</span>
              </div>
              <h3 className="text-2xl font-headline font-bold uppercase mb-1">Cipher-Gate 8TB NVMe</h3>
              <p className="text-gray-400 text-sm mb-4">Encrypted solid state storage matrix.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold text-primary-container">680.00 ETH</span>
                <button className="px-6 py-2 bg-primary-container text-on-primary-container font-bold text-xs uppercase rounded hover:bg-white transition-colors">Acquire</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <aside className="w-full md:w-64 space-y-8 flex-shrink-0">
            <div>
              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] mb-4">CATEGORIES</h4>
              <div className="flex flex-col gap-2">
                <button className="flex items-center justify-between px-4 py-3 rounded-lg bg-surface-container-highest text-[#00F2FF] border-l-2 border-[#00F2FF] transition-all">
                  <span className="text-xs font-bold uppercase tracking-widest">ALL_DEVICES</span>
                  <span className="text-[10px] font-mono">24</span>
                </button>
                <button className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-container-low text-gray-400 transition-all">
                  <span className="text-xs font-bold uppercase tracking-widest">CPU</span>
                  <span className="text-[10px] font-mono">8</span>
                </button>
                <button className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-container-low text-gray-400 transition-all">
                  <span className="text-xs font-bold uppercase tracking-widest">GPU</span>
                  <span className="text-[10px] font-mono">6</span>
                </button>
                <button className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-container-low text-gray-400 transition-all">
                  <span className="text-xs font-bold uppercase tracking-widest">RAM</span>
                  <span className="text-[10px] font-mono">5</span>
                </button>
                <button className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-surface-container-low text-gray-400 transition-all">
                  <span className="text-xs font-bold uppercase tracking-widest">STORAGE</span>
                  <span className="text-[10px] font-mono">5</span>
                </button>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] mb-4">POWER_LIMIT</h4>
              <div className="px-2">
                <div className="h-1 bg-surface-container-highest rounded-full relative">
                  <div className="absolute left-0 right-1/4 h-full bg-primary-container"></div>
                  <div className="absolute left-0 w-3 h-3 bg-white rounded-full -top-1 border-2 border-primary-container"></div>
                  <div className="absolute right-1/4 w-3 h-3 bg-white rounded-full -top-1 border-2 border-primary-container"></div>
                </div>
                <div className="flex justify-between mt-3 text-[10px] font-mono text-gray-400">
                  <span>0W</span>
                  <span>800W</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-primary-container/5 rounded-xl border border-primary-container/10">
              <span className="material-symbols-outlined text-primary-container text-xl mb-2">bolt</span>
              <div className="text-[10px] font-mono text-primary-container/80 uppercase mb-1">Energy Credit</div>
              <div className="text-lg font-bold font-headline text-white">4,290.44 KWH</div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div className="text-xs font-mono text-gray-500">DISPLAYING: <span className="text-white">24 ITEMS FOUND</span></div>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-all">
                  SORT_BY <span className="material-symbols-outlined text-sm">expand_more</span>
                </button>
                <div className="flex border border-outline-variant rounded overflow-hidden">
                  <button className="p-2 bg-surface-container-highest text-primary-container"><span className="material-symbols-outlined text-sm">grid_view</span></button>
                  <button className="p-2 text-gray-500 hover:bg-surface-container-highest transition-all"><span className="material-symbols-outlined text-sm">list</span></button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Hardware Card 1 */}
              <div className="group bg-surface-container-highest rounded-xl p-6 border border-transparent hover:border-[#00F2FF]/30 transition-all duration-300 kinetic-glow-hover flex flex-col">
                <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-surface-container-lowest flex items-center justify-center">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="CPU" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhR6nVZ7hCp3ttcJRzZBAHEdqYnEOySdJobdzB_tcRrufLSzmONbISn3e4pleZ3eY_15ZuCSqrKwqi_DnbjKJJyivzNfkzjT5YcvXcHXy1BIe9pcTYu2yT8vzB4wILfjLCZGNsiYHK9P0KHlpgdrC4T41v3cnu6fuuwfBsY4OYYnj-TfyBilPHuWZgq69BWjmTdHpCDTyTWiG3SLYxTTcZn4LznXlDqa0yH8QfJsd9apxmEqYD0mFESsTWRZKv-98DHd3_sII9cQRp" />
                  <div className="absolute top-3 left-3 px-2 py-1 glass-panel text-[10px] font-mono text-[#00F2FF] rounded uppercase tracking-tighter">STOCK: 12_UNITS</div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">CPU_CORE // GEN_12</span>
                  <span className="material-symbols-outlined text-gray-600 text-lg cursor-pointer hover:text-secondary transition-colors">favorite</span>
                </div>
                <h4 className="text-xl font-headline font-bold uppercase mb-4 group-hover:text-[#00F2FF] transition-colors">Neural-Prime i14</h4>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">Clock_Speed</span>
                    <span className="font-mono text-white">5.8 GHZ</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">Core_Count</span>
                    <span className="font-mono text-white">24_P / 32_E</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-xl font-mono font-bold text-white">840.00 ETH</div>
                  <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all active:scale-95 hover:shadow-[0_0_15px_rgba(0,242,255,0.4)]">Acquire</button>
                </div>
              </div>

              {/* Hardware Card 2 */}
              <div className="group bg-surface-container-highest rounded-xl p-6 border border-transparent hover:border-[#00F2FF]/30 transition-all duration-300 kinetic-glow-hover flex flex-col">
                <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-surface-container-lowest flex items-center justify-center">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="GPU" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3cIBfxpwHsGOnzqU6VCSRLx9K8DjUm53r-0cyk1aUCmCWT8m293x44H3U8NZKRp0lMqJkSUvUuYWi6pmf3vsZwXabBJnd-rmIwVyWwqJIEYl2EUsWDAJNyeJqn0AS0tGUQh5bj2XcTvN3d_8CZNZbXEvV8geqKJEbRTd6x7C1dnyT-CbRy8na-m0GbfU6TIZbTax8XdEknKV3Xr8lt_X8zROOtCa1Utk_js-8KRonVtk9lR1yxFyu6-3t5Jn541Karyk3sHYiShIa" />
                  <div className="absolute top-3 left-3 px-2 py-1 glass-panel text-[10px] font-mono text-[#00F2FF] rounded uppercase tracking-tighter">STOCK: 05_UNITS</div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">GPU_CORE // OVERCLOCKED</span>
                  <span className="material-symbols-outlined text-gray-600 text-lg cursor-pointer hover:text-secondary transition-colors">favorite</span>
                </div>
                <h4 className="text-xl font-headline font-bold uppercase mb-4 group-hover:text-[#00F2FF] transition-colors">Void-Ray TRX 90</h4>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">VRAM_DDR6</span>
                    <span className="font-mono text-white">48_GB</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">TDP_MAX</span>
                    <span className="font-mono text-white">450_WATTS</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-xl font-mono font-bold text-white">2.450.00 ETH</div>
                  <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all active:scale-95 hover:shadow-[0_0_15px_rgba(0,242,255,0.4)]">Acquire</button>
                </div>
              </div>

              {/* Hardware Card 3 */}
              <div className="group bg-surface-container-highest rounded-xl p-6 border border-transparent hover:border-[#00F2FF]/30 transition-all duration-300 kinetic-glow-hover flex flex-col">
                <div className="relative h-48 mb-6 rounded-lg overflow-hidden bg-surface-container-lowest flex items-center justify-center">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="RAM" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmvKgExPHNVBYUhLHrp6Vy0ATZZlX-j3ufUL1ezK0gXLs7M_Uus6H1DUFt9uQOAybwLHp_VI-sf0cerlUTuuqzMHhGXxHaI4tXGy47LX7T9eDyu-cKQUvF4KKBLve5nUl42NgXm_wp6SE2raq7-sKxGqpMGOSmJgU06Wj9kS3z8t5x9DyF0cUAtbGUUQnuMPLHGp5jAayJVWtzS-pw6OvEhJVtuJmS7DiWNJ1smxJIcKxoTkCNZ7W5Be0-d9Eip2EEQKcctQNuul1y" />
                  <div className="absolute top-3 left-3 px-2 py-1 glass-panel text-[10px] font-mono text-[#00F2FF] rounded uppercase tracking-tighter">STOCK: 44_UNITS</div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">RAM_MOD // KINETIC</span>
                  <span className="material-symbols-outlined text-gray-600 text-lg cursor-pointer hover:text-secondary transition-colors">favorite</span>
                </div>
                <h4 className="text-xl font-headline font-bold uppercase mb-4 group-hover:text-[#00F2FF] transition-colors">Pulse-8 DDR5</h4>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">Frequency</span>
                    <span className="font-mono text-white">7200 MHZ</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-outline-variant/30 pb-1">
                    <span className="text-gray-500 uppercase">Latency</span>
                    <span className="font-mono text-white">CL 34</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-xl font-mono font-bold text-white">320.00 ETH</div>
                  <button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all active:scale-95 hover:shadow-[0_0_15px_rgba(0,242,255,0.4)]">Acquire</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
