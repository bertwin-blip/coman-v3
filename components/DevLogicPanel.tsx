
import React from 'react';

const DevLogicPanel: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl border border-slate-700 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <i className="fas fa-microchip text-6xl"></i>
      </div>
      
      <h3 className="text-indigo-400 font-black mb-4 flex items-center gap-2 text-sm uppercase tracking-widest">
        <i className="fas fa-code-branch"></i>
        System Logic Blueprint
      </h3>

      <div className="space-y-6 relative">
        {/* Cascade Logic */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <h4 className="text-white font-bold text-sm">Path A: Automated Cascade</h4>
          </div>
          <div className="pl-4 border-l border-slate-700 ml-1 space-y-3">
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
              <p className="text-[11px] font-mono text-indigo-300 mb-1">// Bulk Transaction</p>
              <p className="text-xs leading-relaxed text-slate-400">
                Calculates and records progress for <strong>all levels</strong> simultaneously using <span className="text-indigo-400">SYSTEM_GEN</span> markers.
              </p>
            </div>
          </div>
        </section>

        {/* Granular Execution */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <h4 className="text-white font-bold text-sm">Path B: Granular Reporting</h4>
          </div>
          <div className="pl-4 border-l border-slate-700 ml-1 space-y-3">
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
              <p className="text-[11px] font-mono text-emerald-300 mb-1">// Single Step AO</p>
              <p className="text-xs leading-relaxed text-slate-400">
                Individual progress reporting. Validates that sub-components exist (or allows them to go negative to signal process gaps).
              </p>
            </div>
          </div>
        </section>

        {/* State Sync */}
        <section className="pt-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-tighter">Inventory State Mutation</p>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="bg-slate-800 p-2 rounded border border-slate-700 flex flex-col justify-center items-center">
              <i className="fas fa-minus text-red-400 mb-1"></i>
              <span>Consumption</span>
            </div>
            <div className="bg-slate-800 p-2 rounded border border-slate-700 flex flex-col justify-center items-center">
              <i className="fas fa-plus text-emerald-400 mb-1"></i>
              <span>Production</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DevLogicPanel;
