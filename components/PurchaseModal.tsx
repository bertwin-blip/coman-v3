
import React, { useState } from 'react';
import { SKUS } from '../constants';

interface Props {
  isOpen: boolean;
  skuId: string | null;
  onClose: () => void;
  onConfirm: (skuId: string, qty: number) => void;
}

const PurchaseModal: React.FC<Props> = ({ isOpen, skuId, onClose, onConfirm }) => {
  const [qty, setQty] = useState<number>(50);

  if (!isOpen || !skuId) return null;

  const sku = SKUS[skuId];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 bg-teal-50 border-b border-teal-200 flex justify-between items-center">
          <h3 className="font-bold text-teal-800 flex items-center gap-2">
            <i className="fas fa-cart-plus"></i> Create Purchase Order
          </h3>
          <button onClick={onClose} className="text-teal-400 hover:text-teal-600">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-8">
          <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Target Material</p>
            <p className="text-lg font-bold text-slate-800">{sku.name}</p>
            <p className="text-xs text-slate-500">{skuId}</p>
          </div>

          <div className="mb-8">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Order Quantity</label>
            <input 
              type="number"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full text-3xl font-black text-teal-600 border-2 border-slate-100 rounded-xl px-4 py-4 focus:border-teal-500 focus:outline-none transition-colors text-center"
              min="1"
            />
            <div className="flex gap-2 mt-3">
              {[10, 50, 100, 500].map(val => (
                <button 
                  key={val}
                  onClick={() => setQty(val)}
                  className="flex-1 py-1.5 rounded-md border border-slate-200 text-[10px] font-bold hover:bg-slate-50"
                >
                  +{val}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => onConfirm(skuId, qty)}
            className="w-full bg-teal-600 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-teal-700 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <i className="fas fa-file-invoice-dollar"></i>
            Submit Order to Vendor
          </button>
          
          <p className="text-center text-[10px] text-slate-400 font-bold mt-4 uppercase">
            Vendor Lead Time: <span className="text-teal-600 italic">IMMEDIATE (PROTOTYPE)</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;
