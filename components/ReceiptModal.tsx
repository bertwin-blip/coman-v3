
import React from 'react';
import { SKUS } from '../constants';
import { SkuType } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (qty: number, automate: boolean) => void;
  qty: number;
  inventory: Record<string, number>;
  onOpenPurchase: (skuId: string) => void;
}

const ReceiptModal: React.FC<Props> = ({ isOpen, onClose, onConfirm, qty, inventory, onOpenPurchase }) => {
  if (!isOpen) return null;

  // 1 Desk needs 2 Drawer Assemblies
  const reqAssemblies = qty * 2;
  const reqUnits = reqAssemblies * 1;
  const curAssemblies = inventory['DRAWER_ASSEMBLY'] || 0;
  const curUnits = inventory['WOOD_DRAWER_UNIT'] || 0;

  // Raw Material Check (simplified for demo)
  const reqPanels = reqUnits * 4;
  const curPanels = inventory['WOOD_PANEL'] || 0;
  const hasRawShortage = curPanels < reqPanels;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        <div className="px-8 py-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-800">Confirm Desk Receipt</h3>
            <p className="text-sm text-slate-500">Executing transaction for {qty} finished units.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="p-8">
          <div className="mb-8 flex items-center gap-4 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
             <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <i className="fas fa-download text-lg"></i>
             </div>
             <div>
               <p className="text-xs font-bold text-indigo-600 uppercase tracking-tighter">Inbound Action</p>
               <p className="text-lg font-bold text-slate-800">Final Receipt: {qty} OFFICE_DESK_DELUXE</p>
             </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">BOM Dependency Status</h4>
              {hasRawShortage && (
                <span className="text-[10px] font-black text-rose-600 flex items-center gap-1 bg-rose-50 px-2 py-1 rounded">
                   <i className="fas fa-circle-exclamation"></i> PROCUREMENT REQUIRED
                </span>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${curAssemblies < reqAssemblies ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'}`}>
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Assemblies (In-Process)</p>
                  {curAssemblies < reqAssemblies && <i className="fas fa-gears text-amber-500 text-xs"></i>}
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-black text-slate-800">{reqAssemblies}</p>
                  <p className="text-[10px] text-slate-500 mb-1">Stock: {curAssemblies}</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${curPanels < reqPanels ? 'bg-rose-50 border-rose-200' : 'bg-green-50 border-green-200'}`}>
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-bold text-slate-600 uppercase">Raw Panels (Purchase Required)</p>
                   {curPanels < reqPanels && (
                     <button onClick={() => onOpenPurchase('WOOD_PANEL')} className="text-[8px] bg-rose-600 text-white px-1.5 py-0.5 rounded hover:bg-rose-700">BUY</button>
                   )}
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-black text-slate-800">{reqPanels}</p>
                  <p className="text-[10px] text-slate-500 mb-1">Stock: {curPanels}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onConfirm(qty, true)}
              className="w-full group text-left p-5 rounded-2xl border-2 border-indigo-200 bg-indigo-50 hover:bg-white hover:border-indigo-500 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-500 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="fas fa-bolt"></i>
                </div>
                <div>
                  <h5 className="font-black text-slate-800">Path A: Automate All Steps (Safe)</h5>
                  <p className="text-sm text-slate-600">Auto-reports all WIP sub-assemblies. {hasRawShortage ? <span className="text-rose-600 font-bold italic">Warning: Missing Raw Materials will trigger negative stock alert.</span> : "Stock is sufficient."}</p>
                </div>
                <div className="ml-auto text-indigo-400 group-hover:text-indigo-600">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </div>
            </button>

            <button 
              onClick={() => onConfirm(qty, false)}
              className="w-full group text-left p-5 rounded-2xl border-2 border-slate-100 bg-slate-50 hover:bg-white hover:border-red-400 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-400 text-white rounded-full flex items-center justify-center group-hover:bg-red-500 transition-colors">
                  <i className="fas fa-hand-pointer"></i>
                </div>
                <div>
                  <h5 className="font-black text-slate-800 group-hover:text-red-600 transition-colors">Path B: Immediate Receipt (Manual)</h5>
                  <p className="text-sm text-slate-600">Records final desk receipt only. Forces inventory consumption from existing stock (regardless of levels).</p>
                </div>
                <div className="ml-auto text-slate-300 group-hover:text-red-400">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
