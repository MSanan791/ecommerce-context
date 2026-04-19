import { Link, useLocation } from 'react-router-dom';

export default function BottomNavBar() {
  const location = useLocation();

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    if (isActive) {
      return "flex flex-col items-center gap-1 text-[#00F2FF]";
    }
    return "flex flex-col items-center gap-1 text-gray-500";
  };

  const getIconStyle = (path) => {
    return location.pathname === path ? { fontVariationSettings: "'FILL' 1" } : {};
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#131313]/90 backdrop-blur-xl border-t border-[#00F2FF]/10 flex justify-around items-center py-4 z-50">
      <Link to="/app" className={getLinkClasses('/app')}>
        <span className="material-symbols-outlined" style={getIconStyle('/app')}>shopping_cart</span>
        <span className="text-[10px] font-bold uppercase font-mono">Market</span>
      </Link>
      <Link to="/app/build" className={getLinkClasses('/app/build')}>
        <span className="material-symbols-outlined" style={getIconStyle('/app/build')}>construction</span>
        <span className="text-[10px] font-bold uppercase font-mono">Build</span>
      </Link>
      <Link to="/app/analyze" className={getLinkClasses('/app/analyze')}>
        <span className="material-symbols-outlined" style={getIconStyle('/app/analyze')}>query_stats</span>
        <span className="text-[10px] font-bold uppercase font-mono">Analyze</span>
      </Link>
      <Link to="/app/pilot" className={getLinkClasses('/app/pilot')}>
        <span className="material-symbols-outlined" style={getIconStyle('/app/pilot')}>person</span>
        <span className="text-[10px] font-bold uppercase font-mono">Pilot</span>
      </Link>
    </nav>
  );
}
