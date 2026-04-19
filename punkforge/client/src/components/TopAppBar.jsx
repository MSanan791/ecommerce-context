import { Link, useLocation } from 'react-router-dom';
import { Search, Settings, UserCircle } from 'lucide-react';

export default function TopAppBar() {
  const location = useLocation();

  return (
    <header className="hidden md:flex flex-col z-50 bg-[#131313]/90 backdrop-blur-md shadow-[0_0_15px_rgba(0,242,255,0.1)] w-full fixed top-0 border-b border-[#00F2FF]/10">
      <div className="flex justify-between items-center w-full px-8 py-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black tracking-tighter text-[#00F2FF] uppercase font-headline">
            PUNKFORGE
          </Link>
          <nav className="flex gap-6">
            <Link
              to="/recommendation"
              className={`font-headline tracking-tight scale-95 active:scale-90 transition-transform hover:text-[#FF4D00] transition-colors duration-150 font-bold ${location.pathname === '/recommendation' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-neutral-400'}`}
            >
              Build
            </Link>
            <Link
              to="/"
              className={`font-headline tracking-tight scale-95 active:scale-90 transition-transform hover:text-[#FF4D00] transition-colors duration-150 font-bold ${location.pathname === '/' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-neutral-400'}`}
            >
              Market
            </Link>
            <Link
              to="/analytics"
              className={`font-headline tracking-tight scale-95 active:scale-90 transition-transform hover:text-[#FF4D00] transition-colors duration-150 font-bold ${location.pathname === '/analytics' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-neutral-400'}`}
            >
              Analyze
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative text-[#00F2FF]">
            <input
              className="bg-surface-container-lowest border border-outline-variant/15 text-on-surface rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all font-body text-sm w-64"
              placeholder="Search..."
              type="text"
            />
            <Search className="absolute left-3 top-2.5 text-on-surface-variant w-4 h-4 pointer-events-none" />
          </div>
          <button className="text-[#00F2FF] hover:text-[#FF4D00] transition-colors duration-150 scale-95 active:scale-90 transition-transform flex items-center justify-center p-2 rounded-lg hover:bg-surface-container-highest">
            <Settings className="w-5 h-5" />
          </button>
          <button className="text-[#00F2FF] hover:text-[#FF4D00] transition-colors duration-150 scale-95 active:scale-90 transition-transform flex items-center justify-center p-2 rounded-lg hover:bg-surface-container-highest">
            <UserCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
