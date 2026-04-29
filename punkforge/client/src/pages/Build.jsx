import { useState } from 'react';
import axios from 'axios';

export default function Build() {
  const [useCase, setUseCase] = useState('');
  const [budget, setBudget] = useState('');
  const [preferences, setPreferences] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedBuild, setGeneratedBuild] = useState(null);
  
  const [error, setError] = useState('');

  const handleGenerateBuild = async (e) => {
    e.preventDefault();
    if (!useCase || !budget) {
      setError('System requires Use Case and Budget parameters.');
      return;
    }

    setIsGenerating(true);
    setError('');
    setGeneratedBuild(null);

    try {
      const token = localStorage.getItem('punkforge_token');
      
      // Requesting the build from your AI microservice
      const response = await axios.post(
        'http://localhost:3000/api/ai/generate-build', 
        { useCase, budget, preferences },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Assuming your AI returns a structured object or array of parts
      setGeneratedBuild(response.data.build);
      
    } catch (err) {
      console.error(err);
      setError('AI Core failed to respond. Check backend link.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveBuild = async () => {
    if (!generatedBuild) return;
    
    setIsSaving(true);
    try {
      const token = localStorage.getItem('punkforge_token');
      
      // Calculate total price accurately
      const total = generatedBuild.reduce((sum, item) => {
        const priceNum = parseFloat(String(item.price).replace(/[^0-9.]/g, '') || 0);
        return sum + priceNum;
      }, 0);

      await axios.post(
        'http://localhost:3000/api/builds/save', 
        {
          name: `Project: ${useCase.substring(0, 15)}...`, // Generates a dynamic name
          totalPrice: total,
          components: generatedBuild // The massive JSON array
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSaveSuccess(true);
    } catch (err) {
      console.error("Failed to save build", err);
      alert("Archive connection failed.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="px-6 lg:px-12 max-w-[1200px] mx-auto pb-12 pt-8">
      
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-headline font-black uppercase tracking-tight italic text-primary-container text-glow flex items-center gap-3">
          <span className="material-symbols-outlined text-4xl">memory</span>
          The Forge Engine
        </h1>
        <p className="text-on-surface-variant font-mono text-sm mt-2">
          Initialize AI parameters. Provide constraints. Generate reality.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* INPUT MATRIX (Left Column) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-[#00F2FF]/20">
            <h2 className="font-headline font-bold uppercase tracking-widest mb-6 border-b border-[#00F2FF]/20 pb-2 text-white">
              System Parameters
            </h2>
            
            <form onSubmit={handleGenerateBuild} className="space-y-5">
              {/* Target Use Case */}
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-primary-container block">Primary Directive (Use Case)</label>
                <textarea 
                  className="w-full bg-[#131313] border border-outline-variant/30 rounded py-3 px-4 text-white focus:border-[#00F2FF]/50 transition-all font-mono text-sm h-24 resize-none" 
                  placeholder="e.g., 4K Gaming, Unreal Engine 5 development, heavy multitasking..." 
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-primary-container block">Capital Allocation (Budget $)</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-on-surface-variant font-mono">$</span>
                  <input 
                    className="w-full bg-[#131313] border border-outline-variant/30 rounded py-3 pl-8 pr-4 text-white focus:border-[#00F2FF]/50 transition-all font-mono" 
                    placeholder="1500" 
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-primary-container block">Hard Constraints (Preferences)</label>
                <input 
                  className="w-full bg-[#131313] border border-outline-variant/30 rounded py-3 px-4 text-white focus:border-[#00F2FF]/50 transition-all font-mono text-sm" 
                  placeholder="e.g., Mini-ITX, All Black, Liquid Cooling" 
                  type="text"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                />
              </div>

              {error && (
                <div className="p-2 bg-red-500/10 border border-red-500/50 text-red-500 text-[10px] font-mono uppercase tracking-widest rounded">
                  {error}
                </div>
              )}

              <button 
                type="submit"
                disabled={isGenerating}
                className="w-full py-4 bg-[#00F2FF]/10 border border-[#00F2FF] text-[#00F2FF] font-headline font-black uppercase tracking-widest rounded shadow-[0_0_15px_rgba(0,242,255,0.1)] hover:bg-[#00F2FF] hover:text-black hover:shadow-[0_0_25px_rgba(0,242,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-wait mt-4"
              >
                {isGenerating ? 'COMPILE NEURAL MESH...' : 'GENERATE ARCHITECTURE'}
              </button>
            </form>
          </div>
        </div>

        {/* OUTPUT GRID (Right Column) */}
        <div className="lg:col-span-2">
          {/* Default State */}
          {!isGenerating && !generatedBuild && (
            <div className="h-full min-h-[400px] border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest/50">
              <span className="material-symbols-outlined text-6xl text-white/5 mb-4">precision_manufacturing</span>
              <p className="font-mono text-sm text-gray-500 uppercase tracking-widest">Awaiting Parameter Input</p>
            </div>
          )}

          {/* Loading State */}
          {isGenerating && (
            <div className="h-full min-h-[400px] border border-[#00F2FF]/20 rounded-xl flex flex-col items-center justify-center text-center p-8 bg-[#00F2FF]/5 relative overflow-hidden">
              <div className="absolute inset-0 circuit-bg opacity-20 animate-pulse"></div>
              <span className="material-symbols-outlined text-6xl text-[#00F2FF] animate-spin mb-4" style={{ animationDuration: '3s' }}>settings</span>
              <p className="font-mono text-sm text-[#00F2FF] uppercase tracking-widest animate-pulse">Consulting AI Microservice...</p>
              <p className="font-mono text-[10px] text-gray-400 mt-2">Searching live market endpoints...</p>
            </div>
          )}

          {/* Success State (Categorized & Visual Display) */}
          {!isGenerating && generatedBuild && (
            <div className="space-y-6">
              <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-headline text-2xl font-bold uppercase tracking-widest text-white">System Architecture</h3>
                  <p className="text-[10px] font-mono text-[#00F2FF] uppercase mt-1">Status: Optimization Complete</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Total Est. Value</p>
                  <span className="font-headline font-bold text-[#00F2FF] text-2xl">${
                    generatedBuild.reduce((sum, item) => sum + parseFloat(String(item.price).replace(/[^0-9.]/g, '') || 0), 0).toFixed(2)
                  }</span>
                  {/* The Disclaimer */}
                  <p className="text-[8px] font-mono text-gray-600 mt-1 uppercase">Market prices fluctuate. Final vendor price may vary.</p>
                </div>
              </div>
              
              {/* Dynamic Categorization */}
              <div className="space-y-8">
                {Object.entries(
                  generatedBuild.reduce((acc, item) => {
                    const cat = item.category || 'Uncategorized';
                    if (!acc[cat]) acc[cat] = [];
                    acc[cat].push(item);
                    return acc;
                  }, {})
                ).map(([category, items]) => (
                  <div key={category} className="space-y-3">
                    {/* Category Header */}
                    <h4 className="font-mono text-xs text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <span className="w-3 h-px bg-[#00F2FF]/50"></span>
                      {category}
                    </h4>

                    {/* Category Items */}
                    <div className="grid gap-3">
                      {items.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-surface-container-lowest/80 border border-white/5 rounded-lg hover:border-[#00F2FF]/40 hover:bg-surface-container-low transition-all group">
                          
                          {/* Image & Title */}
                          <div className="flex items-center gap-4 mb-3 sm:mb-0">
                            {/* Product Image Box */}
                            <div className="w-16 h-16 bg-black rounded flex items-center justify-center border border-white/10 flex-shrink-0 overflow-hidden relative group-hover:border-[#00F2FF]/50 transition-colors">
                              {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                              ) : (
                                <span className="material-symbols-outlined text-gray-600 text-3xl group-hover:text-[#00F2FF]/70 transition-colors">{item.icon || 'dns'}</span>
                              )}
                            </div>
                            
                            {/* Title */}
                            <div>
                              <p className="font-headline font-bold text-white text-sm leading-tight group-hover:text-[#00F2FF] transition-colors">{item.name}</p>
                              <p className="text-[10px] font-mono text-gray-500 mt-1 line-clamp-1 max-w-xs">{item.description || 'Verified Market Listing'}</p>
                            </div>
                          </div>

                          {/* Price & Action */}
                          <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-auto w-full border-t border-white/5 sm:border-none pt-3 sm:pt-0">
                            <p className="font-mono text-white font-bold text-lg">${item.price}</p>
                            <a href={item.link} target="_blank" rel="noreferrer" className="px-5 py-2 bg-[#00F2FF]/10 text-[#00F2FF] border border-[#00F2FF]/30 text-xs font-bold font-mono uppercase tracking-wider rounded hover:bg-[#00F2FF] hover:text-black transition-all flex items-center gap-2 shadow-[0_0_10px_rgba(0,242,255,0)] hover:shadow-[0_0_15px_rgba(0,242,255,0.4)]">
                              Acquire <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              
              {/* Footer Actions */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
                <button 
                  onClick={handleSaveBuild}
                  disabled={isSaving || saveSuccess}
                  className={`flex-1 py-3 font-mono text-xs font-bold uppercase tracking-widest rounded transition-all flex justify-center items-center gap-2 border ${
                    saveSuccess 
                      ? 'bg-secondary-container/20 text-secondary-container border-secondary-container/50 cursor-default'
                      : 'bg-surface-container-highest border-white/10 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {saveSuccess ? 'check_circle' : 'save'}
                  </span> 
                  {saveSuccess ? 'Archived to Core' : isSaving ? 'Saving...' : 'Archive Build'}
                </button>
              </div>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}