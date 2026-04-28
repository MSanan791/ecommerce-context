import { Link } from 'react-router-dom';

export default function Signup() {
  return (
    <>
      {/* Subtle Industrial Background with Circuit Lines */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 circuit-bg opacity-40"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary-container/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        {/* Auth Shell */}
        <div className="w-full max-w-[1000px] grid md:grid-cols-2 rounded-xl overflow-hidden shadow-2xl obsidian-glass ring-1 ring-outline-variant/20">
        {/* Branding/Visual Side */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-surface-container-lowest relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 grayscale hover:grayscale-0 transition-all duration-700">
            <img className="w-full h-full object-cover" alt="Circuit Board" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk2ZUBbs2NRLPXmct6ujkWrbexQdz2xsADdtCBLeqpivVhyZDRfKfYNgGXQ0nKEWyZjB4-6re2YHekIbEA0DUgBcEG8g7S15MeOa-rZPdjnJ4F4dr9KQaRNy73txAFKcIonkmyjdA3DlwNaK6LzwMdcsyazhm9lkE0ngLDqblnOgLhXpZRd4B3ijZ4Pqyfsj2tn9TEOSZKsbg4AC7vxWyj6JXHeLrP-DRn-8qw2UmydKgsAfxExUUoVMt-kg8-Lp6Fln3rdQMwLQaU" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <span className="text-3xl font-black tracking-tighter text-primary-container italic font-headline">PunkForge</span>
            </div>
            <h1 className="font-headline text-5xl font-bold leading-none tracking-tight text-white mb-6">
              INITIALIZE <span className="text-primary-container">SEQUENCE.</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-sm">
              Establish your identity tag in the kinetic core.
            </p>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-surface-dim/80 backdrop-blur-md border border-outline-variant/20">
              <div className="w-10 h-10 rounded bg-primary-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container">person_add</span>
              </div>
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-primary-container">Creation Protocol</p>
                <p className="font-mono text-sm text-white">READY FOR SYNC</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          {/* Toggle Header */}
          <div className="flex gap-8 mb-10 border-b border-outline-variant/10">
            <Link to="/login" className="pb-4 text-on-surface-variant hover:text-white font-headline font-bold uppercase tracking-wider text-sm transition-all">
              Login
            </Link>
            <button className="pb-4 text-primary-container border-b-2 border-primary-container font-headline font-bold uppercase tracking-wider text-sm transition-all">
              Initialize
            </button>
          </div>
          {/* Auth Form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant block ml-1">Identity Tag (Email)</label>
              <div className="glowing-input relative flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg group focus-within:border-primary-container/50 transition-all">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary-container">alternate_email</span>
                <input className="w-full bg-transparent border-none py-4 pl-10 pr-4 text-white focus:ring-0 placeholder:text-outline/40" placeholder="user@punkforge.net" type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1">
                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant block ml-1">Access Protocol (Password)</label>
              </div>
              <div className="glowing-input relative flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg group focus-within:border-primary-container/50 transition-all">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary-container">lock</span>
                <input className="w-full bg-transparent border-none py-4 pl-10 pr-4 text-white focus:ring-0 placeholder:text-outline/40" placeholder="••••••••••••" type="password" />
                <button className="px-3 text-on-surface-variant hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">visibility_off</span>
                </button>
              </div>
            </div>
            <div className="pt-4 flex flex-col gap-4">
              <Link to="/app" className="w-full py-4 bg-primary-container text-on-primary-container font-headline font-black uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:shadow-[0_0_30px_rgba(0,242,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all text-center">
                CREATE ACCOUNT
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-xs text-on-surface-variant font-mono">
              BY INITIALIZING, YOU ACCEPT THE PUNKFORGE KINETIC PROTOCOLS.
            </p>
          </div>
        </div>
      </div>

      </div>

      {/* Footnote Status */}
      <div className="fixed bottom-6 left-6 hidden lg:flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest/80 border border-outline-variant/20 rounded-full">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span className="font-mono text-[10px] tracking-widest text-on-surface-variant">NODE_01_SYNCHRONIZED</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest/80 border border-outline-variant/20 rounded-full">
          <span className="font-mono text-[10px] tracking-widest text-on-surface-variant">LATENCY: 14MS</span>
        </div>
      </div>

      {/* Secondary Decorative Element */}
      <div className="fixed top-6 right-6 font-mono text-[10px] text-primary-container/40 leading-tight hidden lg:block select-none pointer-events-none">
        0x45 0x72 0x61 0x73 0x65<br />
        0x46 0x6F 0x72 0x67 0x65<br />
        0x53 0x79 0x73 0x74 0x65<br />
        0x6D 0x5F 0x43 0x6F 0x72
      </div>
    </>
  );
}
