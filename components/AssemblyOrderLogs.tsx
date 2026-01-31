
import React from 'react';
import { AssemblyOrder } from '../types';

interface Props {
  assemblyOrders: AssemblyOrder[];
}

const AssemblyOrderLogs: React.FC<Props> = ({ assemblyOrders }) => {
  if (assemblyOrders.length === 0) {
    return (
      <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
        <i className="fas fa-clock-rotate-left text-3xl mb-3 opacity-20"></i>
        <p className="text-sm font-medium">No activity recorded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {assemblyOrders.map((ao) => {
        const isTransfer = ao.type === 'TRANSFER_ORDER';
        const isPurchase = ao.type === 'PURCHASE_ORDER';
        
        return (
          <div 
            key={ao.id} 
            className={`flex items-center justify-between p-4 rounded-xl border shadow-sm transition-all hover:translate-x-1 ${
              isPurchase 
                ? 'bg-teal-50/50 border-teal-200'
                : isTransfer 
                  ? 'bg-blue-50/50 border-blue-200' 
                  : ao.type === 'SYSTEM_GENERATED' 
                    ? 'bg-indigo-50/50 border-indigo-100' 
                    : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-1.5 h-10 rounded-full ${
                isPurchase ? 'bg-teal-400' : isTransfer ? 'bg-blue-400' : ao.type === 'SYSTEM_GENERATED' ? 'bg-indigo-400' : 'bg-slate-300'
              }`}></div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-black text-slate-700">{ao.id}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                    isPurchase 
                      ? 'bg-teal-100 text-teal-700'
                      : isTransfer 
                        ? 'bg-blue-100 text-blue-600'
                        : ao.type === 'SYSTEM_GENERATED' 
                          ? 'bg-indigo-100 text-indigo-600' 
                          : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isPurchase ? 'Purchase Received' : isTransfer ? 'Transfer Order' : ao.type === 'SYSTEM_GENERATED' ? 'Auto-Created' : 'Manual Entry'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {isPurchase ? 'Purchased' : isTransfer ? 'Moved' : 'Produced'} {ao.qtyProduced} × {ao.outputSku}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-medium">
                {new Date(ao.timestamp).toLocaleTimeString()}
              </p>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                {isPurchase ? (
                  <span className="text-teal-600 font-bold"><i className="fas fa-truck-ramp-box mr-1"></i> External Vendor</span>
                ) : isTransfer ? (
                   <span className="text-blue-600 font-bold"><i className="fas fa-truck-moving mr-1"></i> Int. Movement</span>
                ) : (
                   <>Status: <span className="text-green-600 font-bold">Completed</span></>
                )}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AssemblyOrderLogs;
