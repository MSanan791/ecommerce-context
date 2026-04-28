import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent page reload
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        email,
        password
      });
      console.log("SERVER RESPONSE DATA:", response.data);
      // Save the token to local storage so the user stays logged in
      // Save the token to local storage so the user stays logged in
      login(response.data.user,response.data.token);

      // Redirect to the dashboard or market page
      navigate('/app/pilot');
      
    } catch (err) {
      console.error("🚨 REAL LOGIN ERROR:", err);
      setError(err.response?.data?.message || 'Failed to connect to the mainframe.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Subtle Industrial Background with Circuit Lines */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 circuit-bg opacity-40"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary-container/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        {/* Auth Shell */}
        <div className="w-full max-w-[1000px] grid md:grid-cols-2 rounded-xl overflow-hidden shadow-2xl obsidian-glass ring-1 ring-outline-variant/20">
        {/* Branding/Visual Side */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-surface-container-lowest relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 grayscale hover:grayscale-0 transition-all duration-700">
            <img className="w-full h-full object-cover" alt="Circuit Board" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk2ZUBbs2NRLPXmct6ujkWrbexQdz2xsADdtCBLeqpivVhyZDRfKfYNgGXQ0nKEWyZjB4-6re2YHekIbEA0DUgBcEG8g7S15MeOa-rZPdjnJ4F4dr9KQaRNy73txAFKcIonkmyjdA3DlwNaK6LzwMdcsyazhm9lkE0ngLDqblnOgLhXpZRd4B3ijZ4Pqyfsj2tn9TEOSZKsbg4AC7vxWyj6JXHeLrP-DRn-8qw2UmydKgsAfxExUUoVMt-kg8-Lp6Fln3rdQMwLQaU" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <span className="text-3xl font-black tracking-tighter text-primary-container italic font-headline">PunkForge</span>
            </div>
            <h1 className="font-headline text-5xl font-bold leading-none tracking-tight text-white mb-6">
              FORGE YOUR <span className="text-primary-container">REALITY.</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-sm">
              Access the kinetic core of decentralized computation and neural engineering.
            </p>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-surface-dim/80 backdrop-blur-md border border-outline-variant/20">
              <div className="w-10 h-10 rounded bg-primary-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container">terminal</span>
              </div>
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-primary-container">System Status</p>
                <p className="font-mono text-sm text-white">V.2.0.4-KINETIC | ACTIVE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          {/* Toggle Header */}
          <div className="flex gap-8 mb-10 border-b border-outline-variant/10">
            <button className="pb-4 text-primary-container border-b-2 border-primary-container font-headline font-bold uppercase tracking-wider text-sm transition-all">
              Login
            </button>
            <Link to="/signup" className="pb-4 text-on-surface-variant hover:text-white font-headline font-bold uppercase tracking-wider text-sm transition-all">
              Initialize
            </Link>
          </div>
          {/* Auth Form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant block ml-1">Identity Tag (Email)</label>
              <div className="glowing-input relative flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg group focus-within:border-primary-container/50 transition-all">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary-container">alternate_email</span>
                <input 
                  className="w-full bg-transparent border-none py-4 pl-10 pr-4 text-white focus:ring-0 placeholder:text-outline/40" 
                  placeholder="user@punkforge.net" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1">
                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant block ml-1">Access Protocol (Password)</label>
                <a className="text-[10px] uppercase tracking-tighter text-outline hover:text-primary-container transition-colors" href="#">Recover?</a>
              </div>
              <div className="glowing-input relative flex items-center bg-surface-container-lowest border border-outline-variant/30 rounded-lg group focus-within:border-primary-container/50 transition-all">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary-container">lock</span>
                <input 
                    className="w-full bg-transparent border-none py-4 pl-10 pr-4 text-white focus:ring-0 placeholder:text-outline/40" 
                    placeholder="••••••••••••" 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                  />
                <button className="px-3 text-on-surface-variant hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">visibility_off</span>
                </button>
              </div>
            </div>
            {/* Neural Link Biometric Option */}
            <button className="w-full py-4 px-6 flex items-center justify-between bg-surface-container-high hover:bg-surface-bright rounded-lg border border-outline-variant/20 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-container/10 rounded">
                  <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                </div>
                <div className="text-left">
                  <p className="font-label text-xs font-bold text-white uppercase tracking-wider">Neural Link</p>
                  <p className="text-[10px] text-on-surface-variant">Biometric identity sync</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary-container">sensors</span>
            </button>
            <div className="pt-4 flex flex-col gap-4">
              {error && (
                <div className="mb-4 p-3 rounded bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-mono uppercase tracking-widest">
                  {error}
                </div>
              )}
              <button 
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full py-4 bg-primary-container text-on-primary-container font-headline font-black uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:shadow-[0_0_30px_rgba(0,242,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all text-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'SYNCING...' : 'INITIALIZE ACCOUNT'}
              </button>
              <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] flex-1 bg-outline-variant/20"></div>
                <span className="text-[10px] font-mono uppercase text-outline">or connect via</span>
                <div className="h-[1px] flex-1 bg-outline-variant/20"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 bg-surface-container border border-outline-variant/10 rounded-lg hover:bg-surface-container-highest transition-colors">
                  <img alt="Google" className="w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7aDK8z-Ra5NLzJllOAUgPrQTDO_d9t8QTJV9bBxf9qBlMBV4hCiMjmYJUO-5WN5UnXsSCv8kOZ7x0dt57zWTYnht4zPn14JE1KnhuIW88ytakd8nmdQJ3obUWkt3ei4PUHbA4D47_LpeBjP_R_K0qRffZopuXUwql22ZLO1owc7pjQfzfXwLN1O2XCO6UNbabA9IT6C3XfNeWlVOa8oZGOKTSCZuYmYrrut4JSUGMX28nLx4VfGyOVH4AfIDSCElL6rrOtJxqdXyE" />
                  <span className="text-xs font-bold uppercase tracking-tighter">Terminal</span>
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-surface-container border border-outline-variant/10 rounded-lg hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-sm">hub</span>
                  <span className="text-xs font-bold uppercase tracking-tighter">Mainframe</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-xs text-on-surface-variant font-mono">
              STRICT PROTOCOL ENFORCED. UNAUTHORIZED ACCESS ATTEMPT WILL BE LOGGED.
            </p>
          </div>
        </div>
      </div>

      </div>

      {/* Footnote Status */}
      <div className="fixed bottom-6 left-6 hidden lg:flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest/80 border border-outline-variant/20 rounded-full">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span className="font-mono text-[10px] tracking-widest text-on-surface-variant">NODE_01_SYNCHRONIZED</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest/80 border border-outline-variant/20 rounded-full">
          <span className="font-mono text-[10px] tracking-widest text-on-surface-variant">LATENCY: 14MS</span>
        </div>
      </div>

      {/* Secondary Decorative Element */}
      <div className="fixed top-6 right-6 font-mono text-[10px] text-primary-container/40 leading-tight hidden lg:block select-none pointer-events-none">
        0x45 0x72 0x61 0x73 0x65<br />
        0x46 0x6F 0x72 0x67 0x65<br />
        0x53 0x79 0x73 0x74 0x65<br />
        0x6D 0x5F 0x43 0x6F 0x72
      </div>
    </>
  );
}
