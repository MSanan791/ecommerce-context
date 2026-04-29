import { useState, useEffect } from 'react';
import axios from 'axios';

const CATEGORIES = ['GPU', 'CPU', 'RAM', 'Storage', 'Motherboard'];

export default function Market() {
  const [activeTab, setActiveTab] = useState('GPU');
  const [marketData, setMarketData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch data when the tab changes
  useEffect(() => {
    const fetchMarketData = async () => {
      // If we already fetched this category, don't fetch it again
      if (marketData[activeTab]) return;

      setLoading(true);
      setError('');

      try {
        const token = localStorage.getItem('punkforge_token');
        const response = await axios.get(`http://localhost:3000/api/ai/market/${activeTab}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setMarketData(prev => ({
          ...prev,
          [activeTab]: response.data.items
        }));
      } catch (err) {
        console.error(err);
        setError(`Failed to fetch live market data for ${activeTab}.`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketData();
  }, [activeTab, marketData]);

  const currentItems = marketData[activeTab] || [];

  return (
    <div className="px-6 lg:px-12 max-w-[1400px] mx-auto pb-12 pt-8">
      
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-headline font-black uppercase tracking-tight italic text-[#00F2FF] text-glow flex items-center gap-3">
            <span className="material-symbols-outlined text-4xl">storefront</span>
            Market Intel
          </h1>
          <p className="text-on-surface-variant font-mono text-sm mt-2">
            Live hardware tracking. Verified vendor listings.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">Live Sync Active</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto custom-scrollbar gap-2 mb-8 pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-3 rounded-lg font-headline font-bold uppercase tracking-widest text-sm whitespace-nowrap transition-all border ${
              activeTab === cat 
                ? 'bg-[#00F2FF]/10 text-[#00F2FF] border-[#00F2FF]/50 shadow-[0_0_15px_rgba(0,242,255,0.2)]' 
                : 'bg-surface-container-lowest text-gray-500 border-white/5 hover:border-white/20 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-mono uppercase tracking-widest rounded">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-72 bg-surface-container-lowest border border-white/5 rounded-xl animate-pulse flex flex-col items-center justify-center">
               <span className="material-symbols-outlined text-4xl text-[#00F2FF]/50 animate-spin" style={{ animationDuration: '3s' }}>radar</span>
               <p className="font-mono text-[10px] text-[#00F2FF]/50 mt-4 uppercase">Scraping Vendor Nodes...</p>
            </div>
          ))}
        </div>
      ) : currentItems.length === 0 && !error ? (
        <div className="h-64 border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest/50">
          <span className="material-symbols-outlined text-6xl text-white/5 mb-4">search_off</span>
          <p className="font-mono text-sm text-gray-500 uppercase tracking-widest">No listings found for {activeTab}.</p>
        </div>
      ) : (
        /* Market Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentItems.map((item, index) => (
            <div key={index} className="glass-panel flex flex-col rounded-xl overflow-hidden border border-white/10 hover:border-[#00F2FF]/50 transition-colors group">
              
              {/* Product Image */}
              <div className="h-48 bg-black relative overflow-hidden flex items-center justify-center">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                ) : (
                  <span className="material-symbols-outlined text-6xl text-gray-700">memory</span>
                )}
                <div className="absolute top-2 right-2 bg-black/80 backdrop-blur px-2 py-1 rounded border border-white/10 text-[10px] font-mono text-gray-300 uppercase">
                  {item.category}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-headline font-bold text-white text-base leading-tight mb-2 group-hover:text-[#00F2FF] transition-colors line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-xs font-mono text-gray-500 mb-4 line-clamp-2 flex-grow">
                  {item.description}
                </p>

                <div className="flex items-end justify-between mt-auto pt-4 border-t border-white/10">
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Live Price</p>
                    <p className="font-mono font-bold text-white text-xl">${item.price}</p>
                  </div>
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-10 h-10 rounded bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 flex items-center justify-center hover:bg-[#00F2FF] hover:text-black transition-colors"
                    title="Acquire Asset"
                  >
                    <span className="material-symbols-outlined text-lg">shopping_cart</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}