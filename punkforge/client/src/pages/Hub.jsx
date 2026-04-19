import { Mic, Send, Gamepad2, Brain, VolumeX } from 'lucide-react';

export default function Hub() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center px-4 relative overflow-hidden bg-surface h-full min-h-[calc(100vh-80px)]">
      {/* Ambient Background Decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full bg-primary-container/5 blur-[120px]"></div>
      </div>

      <div className="z-10 w-full max-w-4xl flex flex-col items-center gap-12 text-center mt-[-10vh]">
        <header className="flex flex-col gap-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface leading-none">
            ENGINEER YOUR <br /> <span className="text-primary-container">REALITY</span>
          </h1>
          <p className="font-body text-on-surface-variant max-w-xl mx-auto">
            Initiate neural handshake. Describe your target specifications, workflow demands, or aesthetic protocols. The Forge will compile your system.
          </p>
        </header>

        {/* Conversational Input */}
        <div className="w-full max-w-2xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-container/20 to-secondary-container/20 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-surface-container-highest/80 backdrop-blur-xl rounded-xl p-2 neon-glow-primary focus-within:neon-glow-primary-active transition-all border border-outline-variant/20">
            <button className="p-4 text-on-surface-variant hover:text-primary-container transition-colors rounded-lg flex items-center justify-center">
              <Mic className="w-6 h-6" />
            </button>
            <input
              className="flex-grow bg-transparent border-none text-on-surface font-body text-lg placeholder-on-surface-variant/50 focus:outline-none focus:ring-0 px-4 h-14"
              placeholder="Describe your dream build..."
              type="text"
            />
            <button className="bg-primary-container text-on-primary-container font-headline font-bold px-6 h-12 rounded-lg hover:shadow-[0_0_15px_rgba(0,242,255,0.4)] transition-all flex items-center gap-2">
              COMPILE
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Starts */}
        <div className="flex flex-col gap-4 items-center w-full mt-8">
          <span className="font-mono text-xs text-on-surface-variant tracking-widest uppercase opacity-70">Suggested Protocols</span>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="glass-panel border border-outline-variant/15 text-on-surface hover:text-primary-container hover:border-primary-container/50 px-4 py-2 rounded-lg font-body text-sm transition-all flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-primary-container" />
              Budget 1440p Gaming
            </button>
            <button className="glass-panel border border-outline-variant/15 text-on-surface hover:text-secondary-container hover:border-secondary-container/50 px-4 py-2 rounded-lg font-body text-sm transition-all flex items-center gap-2">
              <Brain className="w-4 h-4 text-secondary-container" />
              Workstation for AI
            </button>
            <button className="glass-panel border border-outline-variant/15 text-on-surface hover:text-tertiary-container hover:border-tertiary-container/50 px-4 py-2 rounded-lg font-body text-sm transition-all flex items-center gap-2">
              <VolumeX className="w-4 h-4 text-tertiary-container" />
              Ultra-Quiet SFF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
