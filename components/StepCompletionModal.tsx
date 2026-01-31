
import React, { useState } from 'react';
import { SKUS } from '../constants';
import { WorkOrderStep } from '../types';

interface Props {
  step: WorkOrderStep | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (stepIndex: number, qty: number) => void;
  stepIndex: number;
}

const StepCompletionModal: React.FC<Props> = ({ step, isOpen, onClose, onConfirm, stepIndex }) => {
  const [qty, setQty] = useState<number>(0);

  if (!isOpen || !step) return null;

  const sku = SKUS[step.outputSku];
  const remaining = step.plannedQty - step.completedQty;

  const handleConfirm = () => {
    if (qty > 0) {
      onConfirm(stepIndex, qty);
      setQty(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Report Progress: Step {step.sequence}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Quantity to Produce</label>
            <div className="flex items-center gap-4">
              <input 
                type="number"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="flex-1 text-2xl font-black text-indigo-600 border-2 border-slate-100 rounded-xl px-4 py-3 focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="0"
              />
              <button 
                onClick={() => setQty(remaining > 0 ? remaining : 0)}
                className="text-xs font-bold text-indigo-500 hover:text-indigo-700 underline"
              >
                Set Remaining ({remaining})
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-widest">Immediate BOM Requirements</p>
            <div className="space-y-2">
              {sku.bom?.map(comp => (
                <div key={comp.sku} className="flex justify-between items-center text-xs">
                  <span className="text-slate-600 font-medium">{comp.sku}</span>
                  <span className="font-bold text-slate-800">{(comp.qty * qty).toLocaleString()} units</span>
                </div>
              ))}
              {!sku.bom && <p className="text-xs text-slate-400 italic">No components required (Raw Material / External)</p>}
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            disabled={qty <= 0}
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
          >
            Confirm Assembly Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepCompletionModal;
