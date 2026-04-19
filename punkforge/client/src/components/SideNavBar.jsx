import { Link, useLocation } from 'react-router-dom';
import { Cpu, History, Activity, BarChart2, Plus } from 'lucide-react';

export default function SideNavBar() {
  const location = useLocation();

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    const baseClasses = "px-4 py-3 flex items-center gap-3 font-mono text-xs uppercase transition-all duration-150";
    if (isActive) {
      return `${baseClasses} bg-gradient-to-r from-[#00F2FF]/10 to-transparent text-[#00F2FF] border-l-4 border-[#00F2FF] hover:bg-[#353534] hover:text-white`;
    }
    return `${baseClasses} text-neutral-500 hover:bg-[#353534] hover:text-white translate-x-0`;
  };

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-[#131313] border-r border-[#353534] fixed left-0 top-0 py-6 mt-[72px] z-40">
      <div className="px-6 mb-8">
        <h2 className="font-mono text-xs uppercase text-cyan-400 font-bold mb-1 tracking-widest">SYSTEM STATUS</h2>
        <p className="font-mono text-[10px] uppercase text-neutral-500 mt-1">V.2.0.4-ACTIVE</p>
      </div>
      <nav className="flex-1 flex flex-col space-y-1 gap-2">
        <Link to="/" className={getLinkClasses('/')}>
          <Cpu className="w-5 h-5" />
          Core Engine
        </Link>
        <Link to="/recommendation" className={getLinkClasses('/recommendation')}>
          <History className="w-5 h-5" />
          Build History
        </Link>
        <Link to="/analytics" className={getLinkClasses('/analytics')}>
          <Activity className="w-5 h-5" />
          Live Benchmarks
        </Link>
        <Link to="#" className={getLinkClasses('#')}>
          <BarChart2 className="w-5 h-5" />
          Diagnostics
        </Link>
      </nav>
      <div className="px-4 mt-auto pb-20">
        <button className="w-full bg-surface-bright/40 backdrop-blur-md text-primary-container font-headline text-sm font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-bright/60 hover:neon-glow-primary transition-all duration-150 border border-outline-variant/15">
          <Plus className="w-4 h-4" />
          NEW SIMULATION
        </button>
      </div>
    </aside>
  );
}
