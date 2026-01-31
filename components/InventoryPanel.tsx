
import React from 'react';
import { SKUS, INITIAL_WORK_ORDER } from '../constants';
import { SkuType } from '../types';

interface Props {
  inventory: Record<string, number>;
  deltas?: Record<string, number>;
  highlightedSkus?: string[];
  onPurchase?: (skuId: string) => void;
}

const InventoryPanel: React.FC<Props> = ({ inventory, deltas = {}, highlightedSkus = [], onPurchase }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24 z-20">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <i className="fas fa-boxes-stacked text-indigo-500"></i>
            Global Inventory
          </h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Cross-Site View</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold">MODE: REAL-TIME</span>
        </div>
      </div>

      <div className="space-y-2">
        {Object.entries(inventory).map(([skuId, val]) => {
          const qty = val as number;
          const delta = deltas[skuId] || 0;
          const sku = SKUS[skuId];
          const isNegative = qty < 0;
          const isHighlighted = highlightedSkus.includes(skuId);
          const isFinishedGood = sku.type === SkuType.FINISHED_GOOD;
          const isRawMaterial = sku.type === SkuType.RAW_MATERIAL;
          
          return (
            <div 
              key={skuId} 
              className={`flex flex-col p-3 rounded-xl border transition-all duration-300 ${
                isHighlighted 
                  ? 'bg-indigo-50 border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)] scale-[1.02] z-10' 
                  : isNegative 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-slate-50 border-slate-100 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors ${
                    isHighlighted ? 'bg-indigo-600 text-white animate-pulse' :
                    sku.type === SkuType.FINISHED_GOOD ? 'bg-indigo-100 text-indigo-600' :
                    sku.type === SkuType.INTERMEDIATE ? 'bg-blue-100 text-blue-600' :
                    'bg-teal-100 text-teal-600'
                  }`}>
                    <i className={`fas ${
                      sku.type === SkuType.FINISHED_GOOD ? 'fa-box' :
                      sku.type === SkuType.INTERMEDIATE ? 'fa-gears' :
                      'fa-vial'
                    }`}></i>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-800">{skuId}</p>
                      {isHighlighted && (
                        <span className="text-[8px] font-black bg-indigo-200 text-indigo-700 px-1 py-0.5 rounded leading-none uppercase tracking-tighter">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase font-medium">{sku.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  {delta !== 0 && (
                    <div className={`text-[10px] font-black px-2 py-0.5 rounded-full animate-in fade-in slide-in-from-right-2 duration-300 ${
                      delta > 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {delta > 0 ? '+' : ''}{delta}
                    </div>
                  )}
                  <div className="text-right min-w-[3rem]">
                    <p className={`text-lg font-black transition-colors ${
                      isHighlighted ? 'text-indigo-700' : isNegative ? 'text-red-600' : 'text-slate-800'
                    }`}>
                      {qty.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {isFinishedGood && qty > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/50 flex flex-col gap-1.5">
                   <div className="flex justify-between items-center text-[9px] font-bold">
                      <span className="text-slate-400 uppercase tracking-tighter">Site Allocation:</span>
                   </div>
                   <div className="flex h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full w-[100%] transition-all duration-1000"></div>
                   </div>
                   <div className="flex justify-between items-center text-[9px] font-black">
                      <div className="flex items-center gap-1 text-indigo-600">
                        <i className="fas fa-truck-moving"></i>
                        <span>LOGISTICS ACTIVE</span>
                      </div>
                      <span className="text-slate-500">{INITIAL_WORK_ORDER.destinationWarehouse}</span>
                   </div>
                </div>
              )}

              {isRawMaterial && (
                <div className="mt-2 flex justify-end">
                   <button 
                    onClick={() => onPurchase?.(skuId)}
                    className="text-[9px] font-black uppercase text-teal-600 hover:text-teal-800 flex items-center gap-1 bg-teal-50 px-2 py-1 rounded-md border border-teal-100 hover:bg-teal-100 transition-colors"
                   >
                     <i className="fas fa-shopping-cart"></i> Create PO
                   </button>
                </div>
              )}

              {isNegative && (
                <div className="mt-2 p-2 bg-red-100/50 rounded-lg flex items-center justify-between border border-red-200">
                   <span className="text-[9px] text-red-600 font-black animate-pulse flex items-center gap-1">
                      <i className="fas fa-circle-exclamation"></i> SHORTAGE
                   </span>
                   {isRawMaterial && (
                     <button 
                        onClick={() => onPurchase?.(skuId)}
                        className="text-[8px] bg-red-600 text-white px-2 py-1 rounded font-black hover:bg-red-700 transition-colors shadow-sm"
                     >
                        PROCURE NOW
                     </button>
                   )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InventoryPanel;
