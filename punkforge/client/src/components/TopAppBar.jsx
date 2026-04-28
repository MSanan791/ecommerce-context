import { Link, useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function TopAppBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogoutClick = () => {
    logout(); // Clear the state/storage
    navigate('/login'); // Manually redirect
  };
  return (
    <header className="bg-[#131313]/80 backdrop-blur-xl border-b border-[#00F2FF]/10 shadow-[0_0_20px_rgba(0,242,255,0.05)] docked full-width top-0 z-50 fixed w-full">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-black tracking-tighter text-[#00F2FF] italic font-headline uppercase">PunkForge</span>
          <nav className="hidden md:flex items-center gap-6 font-headline tracking-tight font-bold uppercase text-sm">
            <Link
              to="/app/build"
              className={`hover:text-white transition-colors hover:text-[#00F2FF] hover:bg-[#353534]/50 active:scale-95 duration-150 px-2 py-1 ${location.pathname === '/app/build' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-gray-400'}`}
            >
              Build
            </Link>
            <Link
              to="/app"
              className={`hover:text-white transition-colors hover:text-[#00F2FF] hover:bg-[#353534]/50 active:scale-95 duration-150 px-2 py-1 ${location.pathname === '/app' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-gray-400'}`}
            >
              Market
            </Link>
            <Link
              to="/app/analyze"
              className={`hover:text-white transition-colors hover:text-[#00F2FF] hover:bg-[#353534]/50 active:scale-95 duration-150 px-2 py-1 ${location.pathname === '/app/analyze' ? 'text-[#00F2FF] border-b-2 border-[#00F2FF] pb-1' : 'text-gray-400'}`}
            >
              Analyze
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-surface-container-lowest border-outline-variant/15 border px-3 py-1.5 rounded-lg">
            <span className="material-symbols-outlined text-sm text-outline">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-xs font-mono w-48 uppercase text-on-surface" placeholder="QUERY_CORE..." type="text" />
          </div>
          <div className="flex items-center gap-3">
            <Link to="/app/settings" className="material-symbols-outlined text-gray-400 hover:text-[#00F2FF] transition-all active:scale-95 p-2 rounded-lg hover:bg-[#353534]/50">settings</Link>
            <Link to="/app/pilot" className="material-symbols-outlined text-gray-400 hover:text-[#00F2FF] transition-all active:scale-95 p-2 rounded-lg hover:bg-[#353534]/50">person</Link>
          </div>
          <div>
            <button 
              onClick={handleLogoutClick}
              className="flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-colors"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="font-mono text-sm uppercase tracking-wider">Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
