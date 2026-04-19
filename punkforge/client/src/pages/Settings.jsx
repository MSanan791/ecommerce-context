export default function Settings() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-5xl font-headline font-black uppercase tracking-tighter italic text-on-surface mb-2">System Config</h1>
        <div className="h-1 w-24 bg-primary-container kinetic-glow"></div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Account Security Section */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container-low p-8 rounded-lg relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-secondary-container">shield_person</span>
              <h3 className="font-headline font-bold uppercase tracking-widest text-lg">Account Security</h3>
            </div>
            <div className="space-y-4">
              {/* Input Field Industrial Style */}
              <div className="group">
                <label className="block font-mono text-[10px] text-gray-500 mb-1 tracking-widest uppercase">Admin Identity Key</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-lowest border-none outline-none focus:ring-1 focus:ring-primary-container rounded-lg px-4 py-3 text-sm font-mono text-on-surface transition-all" type="password" defaultValue="••••••••••••••••" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary-container">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-surface-container-highest rounded-lg border-l-2 border-primary-container">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-headline font-bold text-xs uppercase text-on-surface">Biometric Unlock</p>
                      <p className="text-[10px] text-gray-500 font-mono mt-1">SECURE_LEVEL: OMEGA</p>
                    </div>
                    {/* Custom Toggle */}
                    <button className="w-10 h-5 bg-primary-container rounded-full relative transition-colors duration-200">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-on-primary rounded-full"></div>
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-surface-container-highest rounded-lg border-l-2 border-outline-variant">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-headline font-bold text-xs uppercase text-on-surface">Neural 2FA</p>
                      <p className="text-[10px] text-gray-500 font-mono mt-1">STATUS: INACTIVE</p>
                    </div>
                    {/* Custom Toggle Off */}
                    <button className="w-10 h-5 bg-surface-container-low rounded-full relative transition-colors duration-200">
                      <div className="absolute left-1 top-1 w-3 h-3 bg-gray-600 rounded-full"></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* API Integrations */}
          <div className="bg-surface-container-low p-8 rounded-lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">api</span>
                <h3 className="font-headline font-bold uppercase tracking-widest text-lg">API Integrations</h3>
              </div>
              <button className="text-[10px] font-mono tracking-widest text-primary-container uppercase border border-primary-container/30 px-3 py-1 rounded-lg hover:bg-primary-container/10 transition-all">Generate_Key</button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg group hover:bg-surface-container-highest transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-surface-container-high rounded flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary">cloud</span>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-sm">NEURAL_CLOUD_V2</h4>
                    <p className="font-mono text-[10px] text-gray-500">Latency: 12ms | Connected</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-600 group-hover:text-primary-container transition-colors cursor-pointer">more_vert</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg group hover:bg-surface-container-highest transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-surface-container-high rounded flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container">hub</span>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-sm">FORGE_SYNC_PROTOCOL</h4>
                    <p className="font-mono text-[10px] text-gray-500">Last Sync: 02:44:12 GMT</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-600 group-hover:text-primary-container transition-colors cursor-pointer">more_vert</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar Settings (Visual Interface & Notifications) */}
        <section className="lg:col-span-4 space-y-8">
          {/* Visual Interface */}
          <div className="glass-panel p-6 rounded-lg kinetic-glow">
            <h3 className="font-headline font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container">visibility</span>
              Visual Interface
            </h3>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="font-mono text-[10px] tracking-widest uppercase text-gray-400">Glow Intensity</label>
                  <span className="font-mono text-[10px] text-primary-container">85%</span>
                </div>
                {/* Segmented Slider */}
                <div className="flex gap-1">
                  <div className="h-2 flex-1 bg-primary-container rounded-sm"></div>
                  <div className="h-2 flex-1 bg-primary-container rounded-sm"></div>
                  <div className="h-2 flex-1 bg-primary-container rounded-sm"></div>
                  <div className="h-2 flex-1 bg-primary-container rounded-sm"></div>
                  <div className="h-2 flex-1 bg-primary-container/20 rounded-sm"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-headline font-medium text-xs uppercase">Scanline Overlay</span>
                  <button className="w-8 h-4 bg-primary-container rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between opacity-50">
                  <span className="font-headline font-medium text-xs uppercase">Monochrome HUD</span>
                  <button className="w-8 h-4 bg-surface-container-high rounded-full relative">
                    <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-gray-500 rounded-full"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Protocols */}
          <div className="bg-surface-container-low p-6 rounded-lg">
            <h3 className="font-headline font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-container">notifications_active</span>
              Notification Protocols
            </h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-3 bg-surface-container-highest rounded-lg cursor-pointer border border-transparent hover:border-primary-container/20 transition-all">
                <input defaultChecked className="w-4 h-4 rounded bg-surface-container-low border-gray-700 text-primary-container focus:ring-primary-container/30" type="checkbox" />
                <div className="flex-1">
                  <p className="font-headline font-bold text-[11px] uppercase">Critical Hardware Alerts</p>
                  <p className="font-mono text-[9px] text-gray-500">Audio + Visual Pulse</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 bg-surface-container-highest rounded-lg cursor-pointer border border-transparent hover:border-primary-container/20 transition-all">
                <input defaultChecked className="w-4 h-4 rounded bg-surface-container-low border-gray-700 text-primary-container focus:ring-primary-container/30" type="checkbox" />
                <div className="flex-1">
                  <p className="font-headline font-bold text-[11px] uppercase">Market Fluctuations</p>
                  <p className="font-mono text-[9px] text-gray-500">Desktop Notification Only</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 bg-surface-container-highest rounded-lg cursor-pointer border border-transparent hover:border-primary-container/20 transition-all">
                <input className="w-4 h-4 rounded bg-surface-container-low border-gray-700 text-primary-container focus:ring-primary-container/30" type="checkbox" />
                <div className="flex-1">
                  <p className="font-headline font-bold text-[11px] uppercase">Simulation Batch Complete</p>
                  <p className="font-mono text-[9px] text-gray-500">Push to Neural Link</p>
                </div>
              </label>
            </div>
          </div>

          {/* Action Component */}
          <div className="space-y-3">
            <button className="w-full bg-primary-container text-on-primary-container font-headline font-black uppercase tracking-widest py-4 rounded-lg hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all active:scale-[0.98]">
              SAVE_CONFIG_DATA
            </button>
            <button className="w-full bg-surface-container-highest text-gray-400 font-headline font-bold uppercase tracking-widest py-4 rounded-lg hover:text-white transition-all">
              RESET_TO_DEFAULTS
            </button>
          </div>
        </section>
      </div>

      {/* Visual Flare Image */}
      <div className="mt-16 relative h-48 rounded-lg overflow-hidden grayscale opacity-30">
        <img alt="Industrial hardware schematic" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7widImkKYEHKBVFtMLdnd0z1oY2X2UFBieQ-J8nlkvzGivpKrFBGlpDblVsag95ivnKq5PX5yujacVNFai6ZGHElxCZl940Tvo56dYPRRGDfLxVhDVigOs5nwJx-m6S4E7vfTKyoy2H5LJWr6sK3Ncb33kr-tO7_d1S15kvX9TKCcCk_edeD8OnOmVWrY3n-LZzXhONE_knBIZ3YGQXPb4fkgoIDmI-4mJqpdx9ZG2IHFVPMoOjBIzIrbQQ198BsZ_Sr65TQGxGZT" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      </div>
    </div>
  );
}
