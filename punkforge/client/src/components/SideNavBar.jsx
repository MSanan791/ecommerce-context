import { Link, useLocation } from 'react-router-dom';

export default function SideNavBar() {
  const location = useLocation();

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    const baseClasses = "flex items-center gap-3 px-6 py-4 font-mono text-xs uppercase tracking-widest transition-all transition-transform";
    if (isActive) {
      return `${baseClasses} bg-[#00F2FF]/10 text-[#00F2FF] border-r-4 border-[#00F2FF] shadow-[0_0_15px_rgba(0,242,255,0.15)] active:translate-x-1`;
    }
    return `${baseClasses} text-gray-500 hover:bg-[#353534] hover:text-white active:translate-x-1`;
  };

  return (
    <aside className="hidden lg:flex flex-col h-screen border-r border-[#00F2FF]/5 bg-[#131313] w-64 fixed left-0 top-0 pt-24 z-40">
      {location.pathname !== '/app/settings' ? (
        <>
          <div className="px-6 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center border border-[#00F2FF]/20 overflow-hidden">
                <img className="w-full h-full object-cover" alt="Pilot avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_vFUnj5rhE4OK-Hl7Az1wtpUNOAIMZf05vqAFCZAxfyR6bjjrIqBG38zGEUJ0KbJegWWw8WCdvUKg9cSXIZPBQlQM0MegDhU0usKVPqghZWInWT0fDU46ccI0xIougYxwdzrvQWFmTKTvCVJ-pRYjc22YxW_o3z0I-1FxUK00ewO03bYi2oWJzYW_SGPais6pnn8h9WLqmMNhGuqt5w7dYB5s3Zeqg1BjTIU7CUGLg6AWNfIQCKqm1Yxo4c81OgB4iq7rAlDsyvYX" />
              </div>
              <div>
                <div className="text-[#00F2FF] font-bold font-mono text-xs uppercase tracking-widest leading-none">SYSTEM_CORE</div>
                <div className="text-gray-500 font-mono text-[10px] uppercase tracking-tighter">V.2.0.4-KINETIC</div>
              </div>
            </div>
          </div>
          <nav className="flex-1">
            <Link to="#" className={getLinkClasses('#status')}>
              <span className="material-symbols-outlined text-lg">memory</span>
              System Status
            </Link>
            <Link to="/app/build" className={getLinkClasses('/app/build')}>
              <span className="material-symbols-outlined text-lg">biotech</span>
              Simulations
            </Link>
            <Link to="#" className={getLinkClasses('#overclock')}>
              <span className="material-symbols-outlined text-lg">speed</span>
              Overclock
            </Link>
            <Link to="/app/analyze" className={getLinkClasses('/app/analyze')}>
              <span className="material-symbols-outlined text-lg">terminal</span>
              Diagnostics
            </Link>
          </nav>
          <div className="p-6">
            <button className="w-full py-4 bg-primary-container text-on-primary-container font-headline font-bold text-xs uppercase tracking-[0.2em] rounded-lg hover:shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all active:scale-95">
              INITIATE_SCAN
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="px-6 mb-8">
            <h2 className="text-[#00F2FF] font-bold font-mono text-xs uppercase tracking-widest">SYSTEM_CORE</h2>
            <p className="text-gray-500 font-mono text-[10px] tracking-[0.2em]">V.2.0.4-KINETIC</p>
          </div>
          <nav className="flex-1">
            <Link to="/app/settings" className={getLinkClasses('/app/settings')}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
              <span>General</span>
            </Link>
            <Link to="#" className={getLinkClasses('#status')}>
              <span className="material-symbols-outlined">memory</span>
              <span>System Status</span>
            </Link>
            <Link to="/app/build" className={getLinkClasses('/app/build')}>
              <span className="material-symbols-outlined">biotech</span>
              <span>Simulations</span>
            </Link>
            <Link to="#" className={getLinkClasses('#overclock')}>
              <span className="material-symbols-outlined">speed</span>
              <span>Overclock</span>
            </Link>
            <Link to="/app/analyze" className={getLinkClasses('/app/analyze')}>
              <span className="material-symbols-outlined">terminal</span>
              <span>Diagnostics</span>
            </Link>
          </nav>
          <div className="p-6">
            <button className="w-full bg-[#00F2FF]/5 border border-[#00F2FF]/20 text-[#00F2FF] py-3 rounded-lg font-mono text-[10px] tracking-widest hover:bg-[#00F2FF]/10 transition-all">
              INITIATE_SCAN
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
