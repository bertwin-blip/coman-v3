
import React from 'react';

interface Props {
  activeStep: number | null;
  totalSteps: number;
  message: string;
  delay: number;
  onDelayChange: (newDelay: number) => void;
}

const SimulationVisualizer: React.FC<Props> = ({ activeStep, totalSteps, message, delay, onDelayChange }) => {
  if (activeStep === null) return null;

  const progress = ((activeStep + 1) / totalSteps) * 100;
  
  // Convert delay to a readable "Speed Factor"
  // 400ms = 3x (Fast), 1200ms = 1x (Normal), 3000ms = 0.4x (Slow)
  const speedLabel = delay <= 500 ? "FAST" : delay >= 2500 ? "SLOW (AUDIT)" : "NORMAL";

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] w-full max-w-lg px-4 animate-in slide-in-from-bottom-8 duration-300">
      <div className="bg-slate-900 border border-indigo-500/50 shadow-[0_0_30px_rgba(79,70,229,0.4)] rounded-2xl p-6 backdrop-blur-xl">
        
        {/* Header Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_10px_#6366f1]"></div>
            <h4 className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.25em]">Automated Cascade Engine</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-mono text-[9px] px-1.5 py-0.5 border border-slate-700 rounded">MATH_MODE: ACTIVE</span>
          </div>
        </div>

        {/* Message & Progress */}
        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-end min-h-[2.5rem]">
            <p className="text-white font-bold text-sm leading-tight max-w-[80%]">
              {message}
              <span className="inline-flex w-4 ml-1">
                <span className="animate-[bounce_1s_infinite]">.</span>
                <span className="animate-[bounce_1s_infinite_200ms]">.</span>
                <span className="animate-[bounce_1s_infinite_400ms]">.</span>
              </span>
            </p>
            <p className="text-indigo-400 font-mono text-xs font-black">{progress.toFixed(0)}%</p>
          </div>

          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500 ease-out shadow-[0_0_15px_#6366f1] relative"
              style={{ width: `${progress}%` }}
            >
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]"></div>
            </div>
          </div>
        </div>

        {/* Controls Overlay */}
        <div className="pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <i className="fas fa-gauge-high text-slate-500 text-[10px]"></i>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Playback Delay: <span className="text-indigo-400">{delay}ms</span></label>
            </div>
            <span className={`text-[9px] font-black px-2 py-0.5 rounded ${
               speedLabel === 'FAST' ? 'bg-indigo-900/50 text-indigo-400' :
               speedLabel === 'SLOW (AUDIT)' ? 'bg-amber-900/50 text-amber-400' : 'bg-slate-800 text-slate-400'
            }`}>
              {speedLabel}
            </span>
          </div>
          <input 
            type="range" 
            min="200" 
            max="4000" 
            step="100"
            value={delay} 
            onChange={(e) => onDelayChange(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[8px] text-slate-600 font-bold mt-1 px-1">
            <span>FAST</span>
            <span>AUDIT MODE</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default SimulationVisualizer;
