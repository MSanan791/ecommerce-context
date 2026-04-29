import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Analyze() {
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeBuild, setActiveBuild] = useState(null);

  useEffect(() => {
    const fetchBuilds = async () => {
      try {
        const token = localStorage.getItem('punkforge_token');
        const response = await axios.get('http://localhost:3000/api/builds', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setBuilds(response.data);
        if (response.data.length > 0) {
          setActiveBuild(response.data[0]); // Auto-select the newest build
        }
      } catch (err) {
        console.error("Failed to fetch archives", err);
        setError('Failed to sync with Neural Core archives.');
      } finally {
        setLoading(false);
      }
    };

    fetchBuilds();
  }, []);

  if (loading) {
    return <div className="p-12 text-primary-container font-mono text-sm animate-pulse">DECRYPTING ARCHIVES...</div>;
  }

  return (
    <div className="px-6 lg:px-12 max-w-[1400px] mx-auto pb-12 pt-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-headline font-black uppercase tracking-tight italic text-secondary-container text-glow flex items-center gap-3">
          <span className="material-symbols-outlined text-4xl">query_stats</span>
          Architecture Analysis
        </h1>
        <p className="text-on-surface-variant font-mono text-sm mt-2">
          Review, compare, and deploy saved system matrices.
        </p>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-mono uppercase tracking-widest rounded">
          {error}
        </div>
      )}

      {builds.length === 0 && !error ? (
        <div className="h-64 border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest/50">
          <span className="material-symbols-outlined text-6xl text-white/5 mb-4">folder_off</span>
          <p className="font-mono text-sm text-gray-500 uppercase tracking-widest">No architectures found in archive.</p>
          <p className="font-mono text-xs text-gray-600 mt-2">Visit the Forge Engine to generate your first build.</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: Archive List */}
          <div className="w-full lg:w-1/3 space-y-4">
            <h2 className="font-headline font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2 mb-4">
              Saved Configurations
            </h2>
            <div className="flex flex-col gap-3 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
              {builds.map((build) => (
                <div 
                  key={build.id}
                  onClick={() => setActiveBuild(build)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    activeBuild?.id === build.id 
                      ? 'bg-secondary-container/10 border-secondary-container/50 shadow-[0_0_15px_rgba(255,100,200,0.1)]' 
                      : 'bg-surface-container-lowest border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-headline font-bold uppercase text-sm ${activeBuild?.id === build.id ? 'text-secondary-container' : 'text-white'}`}>
                      {build.name}
                    </h3>
                    <span className="font-mono text-xs text-gray-500">
                      {new Date(build.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[10px] font-mono text-gray-500 uppercase">Total Value</span>
                    <span className="font-mono font-bold text-white">${parseFloat(build.totalPrice).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Active Build Detail */}
          <div className="w-full lg:w-2/3">
            {activeBuild ? (
              <div className="glass-panel p-6 lg:p-8 rounded-xl border border-secondary-container/20">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-[10px] font-mono text-secondary-container uppercase tracking-widest mb-1">Active Matrix</p>
                    <h2 className="text-3xl font-headline font-black uppercase tracking-tight text-white">{activeBuild.name}</h2>
                  </div>
                  <div className="text-left sm:text-right mt-4 sm:mt-0">
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Final Market Value</p>
                    <span className="text-3xl font-mono font-bold text-secondary-container">${parseFloat(activeBuild.totalPrice).toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Because we stored the JSON directly in Postgres, we can map it instantly! */}
                  {activeBuild.components.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-[#131313] border border-white/5 rounded hover:border-white/20 transition-colors">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-black rounded flex items-center justify-center border border-white/10 overflow-hidden">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                            ) : (
                              <span className="material-symbols-outlined text-gray-600">{item.icon || 'dns'}</span>
                            )}
                          </div>
                        <div>
                          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{item.category}</p>
                          <p className="font-headline font-bold text-white text-sm">{item.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <p className="font-mono text-white text-sm">${item.price}</p>
                        <a href={item.link} target="_blank" rel="noreferrer" className="text-secondary-container hover:text-white transition-colors" title="View Market Link">
                          <span className="material-symbols-outlined text-xl">open_in_new</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/10 flex gap-4 justify-end">
                    <button className="px-6 py-2 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-widest hover:bg-red-500/10 rounded transition-colors">
                        Delete Archive
                    </button>
                    <button className="px-6 py-2 bg-secondary-container text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-black rounded transition-colors">
                        Compare Build
                    </button>
                </div>
              </div>
            ) : null}
          </div>

        </div>
      )}
    </div>
  );
}