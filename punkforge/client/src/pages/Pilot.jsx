import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Pilot() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('punkforge_token');
      
      // If no token exists, boot them back to login
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get('http://localhost:3000/api/users/profile', {
          headers: {
            Authorization: `Bearer ${token}` // Send the token in the headers
          }
        });
        setProfile(response.data);
      } catch (error) {
        console.error("Failed to fetch profile", error);
        localStorage.removeItem('punkforge_token'); // Clear bad token
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) {
    return <div className="p-12 text-primary-container font-mono text-sm animate-pulse">ESTABLISHING NEURAL LINK...</div>;
  }

  return (
    <div className="px-6 lg:px-12 max-w-[1600px] pb-12">
      {/* Profile Hero Section */}
      <section className="relative mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container/5 to-transparent rounded-xl -z-10"></div>
        <div className="flex flex-col md:flex-row items-center md:items-end gap-8 p-8">
          
          {/* Avatar Section Remains the Same... */}
          <div className="relative">
            <div className="w-40 h-40 rounded-xl overflow-hidden border-2 border-[#00F2FF]/20 glow-cyan">
              <img alt="User Pilot Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ2o6-qxTQuX_uDbFmCGlNsPH6DalQsU-CCW4EHtT5tQU0WaUxTxIqd83sOWLXaZkXUylTExkDUbzuMY593NMRUWUb9qT4YY4MAXhmVVAm6zbIf0I_J0quqDfJw4optTVjRee9FssMqy4Dk2-P0-a8fRO2MgUmJYQ0jLVVad6ftHunIrF-mfgCIBmr_h2uOCiZS0QoFQw0Foesen_j-WjHKuN2v4Yj2IDXEJDT8Dc3sW52kKH7eHlBtu6aq6Wz2-0podmARvSKjhrr" />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-secondary-container text-white px-3 py-1 text-[10px] font-mono font-bold uppercase rounded border border-white/10 shadow-lg">
              Rank: Elite
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
              {/* DYNAMIC USERNAME INSERTED HERE */}
              <h1 className="text-4xl lg:text-5xl font-headline font-black uppercase tracking-tight italic text-primary-container text-glow">
                {profile?.username || "Unknown_Pilot"}
              </h1>
              <span className="bg-surface-container-highest border border-[#00F2FF]/10 text-[#00F2FF] px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full self-center md:self-auto">verified_pilot</span>
            </div>
            
            {/* DYNAMIC EMAIL INSERTED HERE */}
            <p className="text-on-surface-variant font-body max-w-xl mb-6 font-mono text-sm">
              Comm_Link: {profile?.email}
            </p>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-surface-container-low p-4 rounded-lg border-l-2 border-primary-container">
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Builds Completed</div>
                <div className="text-2xl font-headline font-bold text-white tracking-tight">1,284</div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg border-l-2 border-primary-container">
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Efficiency Score</div>
                <div className="text-2xl font-headline font-bold text-white tracking-tight">99.4%</div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg border-l-2 border-secondary-container">
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Market Tier</div>
                <div className="text-2xl font-headline font-bold text-white tracking-tight">LEGENDARY</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Saved Builds & Wishlist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Saved Builds Column (Left-Heavy) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-6 bg-[#00F2FF] block"></span>
              Saved_Builds
            </h2>
            <button className="text-[10px] font-mono uppercase text-[#00F2FF] hover:underline">View All Archives</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Build Card 1 */}
            <div className="glass-panel rounded-xl overflow-hidden group hover:scale-[1.01] transition-all duration-300">
              <div className="h-48 relative overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Build" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0tdPHbxZ8ffd1tBtIPI1i3zSg7CwCtL1xk_yCROpP7fRGSY3Db05uDxxGhG08wA3e1xFl9GenykbzLvn-cJZjCfRnxMHqnrJZeUmVG1C9bw4fsIJMktHTKIfMXBSv_VxcX5OIzlrc6Gb3C6oeQED9t8Sf93HQaPI5e1ZOI_2EjDZYkPOAu_DnNxSBohSMdKsbQ-llIB341syDe1J7Pv7I1u_76ogU2i8UtdNrfN6jSJ32IKezPiJH90UDWUINL5iBV39AwweU_UNT" />
                <div className="absolute top-3 right-3 bg-[#131313]/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-primary-container">4.8 kW</div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-headline font-bold uppercase text-lg leading-none mb-1">Supernova_9</h3>
                    <p className="text-[10px] font-mono text-gray-500">OPTIMIZED FOR NEURAL RENDERING</p>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 cursor-pointer hover:text-white">more_vert</span>
                </div>
                <div className="flex gap-2">
                  <span className="bg-surface-container-lowest px-2 py-1 text-[10px] font-mono text-on-surface-variant">RTX 5090 Ti</span>
                  <span className="bg-surface-container-lowest px-2 py-1 text-[10px] font-mono text-on-surface-variant">Liquid_N2</span>
                </div>
              </div>
            </div>
            {/* Build Card 2 */}
            <div className="glass-panel rounded-xl overflow-hidden group hover:scale-[1.01] transition-all duration-300">
              <div className="h-48 relative overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Server" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxJQVDT8iC_VEW8OHaf3ITXHi4eI8UtZFhTVyb_XYBC0kIrKq1w-PokC5qEcP5jkx5Ssi3PumSabUL4i3l7RdkLrmHrYLvUZbUlIzmwJgpseYm9fNeAs7upFcVGuMsi5H3wHMgHedKWaR8xqP4pfYeC1U3AScQjPwjeL-6sRENzA9WgsC5kb5C9UZ2BMHmH0sgn_knHwoA7Kx-XjJQF9q4XiHDmdmYr8wNfx5WQVv_sG5ehrAWJYV8fVm9em-3gkJRas5LeTLcbaru" />
                <div className="absolute top-3 right-3 bg-[#131313]/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-primary-container">12.1 kW</div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-headline font-bold uppercase text-lg leading-none mb-1">Deep_State_Core</h3>
                    <p className="text-[10px] font-mono text-gray-500">CRYPTO_ANALYTICS RIG</p>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 cursor-pointer hover:text-white">more_vert</span>
                </div>
                <div className="flex gap-2">
                  <span className="bg-surface-container-lowest px-2 py-1 text-[10px] font-mono text-on-surface-variant">Threadripper</span>
                  <span className="bg-surface-container-lowest px-2 py-1 text-[10px] font-mono text-on-surface-variant">Dual-Grid</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hardware Wishlist (Sidebar Style) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-6 bg-secondary-container block"></span>
              Wishlist
            </h2>
          </div>
          <div className="bg-surface-container-low rounded-xl p-6 border border-[#00F2FF]/5 glow-cyan">
            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4 items-center group cursor-pointer">
                <div className="w-16 h-16 rounded bg-surface-container-highest overflow-hidden flex-shrink-0">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="GPU" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArT0zfH6W05Gf8vx4yHzKy61Fgv3XRs0jEk71k1whMYN9riqP4l_c6Y3paRjAe7M8SWH60Mn7Q10H1mlf0fgaf7MU5RRkobxVNgE2leiGMvGSK73tEwyOcTV7Lz_-RQb5K-BF5QGvI6s6PpLf3A-rBOGB5yHArzN4uhfiL64wLtAQCBUfT8ZL9H42kPBcPI_2yobUlVkSh3hXd9Nfmt1BLD8X-1BYYONSVJNntD3_qgHpCWkjIfw29bef2Qgr_lvL9AtEx3EgJrHeB" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-headline font-bold uppercase tracking-tight">Void_Walker GPU</h4>
                  <div className="text-[10px] font-mono text-primary-container">7,400 FORGE_COINS</div>
                </div>
                <span className="material-symbols-outlined text-gray-600 text-sm group-hover:text-primary-container">shopping_cart</span>
              </div>
              {/* Item 2 */}
              <div className="flex gap-4 items-center group cursor-pointer">
                <div className="w-16 h-16 rounded bg-surface-container-highest overflow-hidden flex-shrink-0">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="RAM" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6Sbvq0huo1ooynHlUXMLOr46DhY-p-aRfYI5cdy4eqObD1PYuOFBd6MM-kYSY8LJFEgdmdye4q1SwK8S2yLZBKiu4MnYaMuuGBs8TCKcjmgSvaOBwc2_lDt6-g3M_YOxRMz-okgk2HTXNuYGzBC2hFKyYffyOanOZ-V4XCn5mKoBMBZHiGhB6yxnObIG87n27DAbzCTSDqOu0Bzqgkv5_vAtx-i9mwCy-GPDu-clep1_Oft_Ak_EK4cD-zxkbK-bX0EMbwcKa8fsS" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-headline font-bold uppercase tracking-tight">Kinetic 128GB RAM</h4>
                  <div className="text-[10px] font-mono text-primary-container">1,200 FORGE_COINS</div>
                </div>
                <span className="material-symbols-outlined text-gray-600 text-sm group-hover:text-primary-container">shopping_cart</span>
              </div>
              {/* Item 3 */}
              <div className="flex gap-4 items-center group cursor-pointer">
                <div className="w-16 h-16 rounded bg-surface-container-highest overflow-hidden flex-shrink-0">
                  <img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Chassis" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ6qsCFDuIXszqjcZ99ERB1il9JN8OHGf-bxwGSR3JfhkYoC40fVGYd8ZpZeRfUzockbtyUw4pokS-5Mi_WKfjsLM4vI8Hmu7JcraYuQi5lwfZOfMPJnIhgV-2q7cA-JuzBMGPQNpk7ehSh_67XAw4VUuXxVLkWTg9iYjMpXSLWtkdYQwsMDEnRBAMz-Mi8sSI4GXETA57SRptHgrdplEkOZJagkjUtEpUfSQaNkX14znzqqnpvWVedcbFPH8t4ajhZ5qQPPiNSgWF" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-headline font-bold uppercase tracking-tight">Obsidian Chassis v4</h4>
                  <div className="text-[10px] font-mono text-primary-container">3,950 FORGE_COINS</div>
                </div>
                <span className="material-symbols-outlined text-gray-600 text-sm group-hover:text-primary-container">shopping_cart</span>
              </div>
            </div>
            <button className="w-full mt-8 py-3 border border-[#00F2FF]/20 text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-white hover:bg-[#00F2FF]/10 transition-colors">
              Expand_Market_Intel
            </button>
          </div>
          {/* Achievements / Badges Section */}
          <div className="pt-6">
            <h3 className="font-headline text-xs font-bold uppercase tracking-widest text-gray-500 mb-4 italic">Badges_Earned</h3>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container/10 border border-primary-container/30 flex items-center justify-center" title="1k Builds">
                <span className="material-symbols-outlined text-primary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary-container/10 border border-secondary-container/30 flex items-center justify-center" title="Overclocker">
                <span className="material-symbols-outlined text-secondary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-white/5 flex items-center justify-center" title="Market Founder">
                <span className="material-symbols-outlined text-white/40 text-lg">storefront</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Diagnostic Section */}
      <section className="mt-16 bg-surface-container-lowest p-6 rounded-xl border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-gray-800 leading-tight select-none">
          0x44 0xFA 0x12 0x99<br />
          0x00 0x11 0x22 0x33<br />
          0xFA 0x90 0xBC 0xDE
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-[#00F2FF]/10 rounded flex items-center justify-center">
              <span className="material-symbols-outlined text-[#00F2FF] animate-pulse">radar</span>
            </div>
            <div>
              <h4 className="font-mono text-sm text-[#00F2FF] uppercase font-bold tracking-widest">Active_Scan_Process</h4>
              <p className="text-[10px] font-mono text-gray-500">NEURAL_MESH_LATENCY: 4.2ms | SYNC_STATUS: NOMINAL</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-end">
              <div className="text-[10px] font-mono text-gray-500">CORE_TEMP</div>
              <div className="text-xl font-mono text-white">32.4°C</div>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="flex flex-col items-end">
              <div className="text-[10px] font-mono text-gray-500">LOAD_AVG</div>
              <div className="text-xl font-mono text-white">12.1%</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
