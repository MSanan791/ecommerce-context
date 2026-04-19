import { Link, useLocation } from 'react-router-dom';
import { Terminal, Box, Wrench, LineChart } from 'lucide-react';

export default function BottomNavBar() {
  const location = useLocation();

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    const baseClasses = "flex flex-col items-center justify-center font-['Inter'] text-[10px] font-bold uppercase transition-transform duration-200";
    if (isActive) {
      return `${baseClasses} text-[#00F2FF] shadow-[0_0_10px_rgba(0,242,255,0.4)] scale-110`;
    }
    return `${baseClasses} text-neutral-600 hover:text-[#FF4D00]`;
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 md:hidden bg-[#131313]/95 backdrop-blur-lg border-t border-[#00F2FF]/20 rounded-t-lg shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
      <Link to="/" className={getLinkClasses('/')}>
        <Terminal className="w-6 h-6 mb-1" />
        Home
      </Link>
      <Link to="#" className={getLinkClasses('#')}>
        <Box className="w-6 h-6 mb-1" />
        Vault
      </Link>
      <Link to="/recommendation" className={getLinkClasses('/recommendation')}>
        <Wrench className="w-6 h-6 mb-1" />
        Forge
      </Link>
      <Link to="/analytics" className={getLinkClasses('/analytics')}>
        <LineChart className="w-6 h-6 mb-1" />
        Stats
      </Link>
    </nav>
  );
}
