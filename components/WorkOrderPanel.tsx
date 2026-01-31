
import React from 'react';
import { WorkOrderStep } from '../types';
import { SKUS } from '../constants';

interface Props {
  steps: WorkOrderStep[];
  onCompleteStep: (index: number) => void;
  onHoverStep: (index: number | null) => void;
  processingStepIndex: number | null;
}

const WorkOrderPanel: React.FC<Props> = ({ steps, onCompleteStep, onHoverStep, processingStepIndex }) => {
  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const sku = SKUS[step.outputSku];
        const progress = (step.completedQty / step.plannedQty) * 100;
        const isProcessing = processingStepIndex === index;
        const isLogistics = step.isLogistics;
        
        return (
          <div 
            key={step.id} 
            className="relative group"
            onMouseEnter={() => onHoverStep(index)}
            onMouseLeave={() => onHoverStep(null)}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex flex-col items-center justify-center">
                 <div className={`w-8 h-8 rounded-full border-2 z-10 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                   isProcessing 
                    ? 'border-indigo-500 bg-indigo-500 text-white animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.5)]' 
                    : isLogistics 
                      ? 'border-blue-200 bg-blue-50 text-blue-600'
                      : 'border-slate-200 bg-white text-slate-500 group-hover:border-indigo-400'
                 }`}>
                  {isLogistics ? <i className="fas fa-truck text-[10px]"></i> : step.sequence}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-full bg-slate-100 absolute top-8 bottom-0 -z-0"></div>
                )}
              </div>
              
              <div className={`flex-1 p-4 rounded-xl border transition-all duration-500 flex items-center justify-between cursor-default ${
                isProcessing 
                  ? 'bg-indigo-50 border-indigo-300 shadow-md translate-x-2' 
                  : isLogistics 
                    ? 'bg-blue-50/30 border-blue-100 hover:border-blue-300 hover:bg-white'
                    : 'bg-slate-50 border-slate-200 group-hover:border-indigo-200 group-hover:bg-white group-hover:shadow-sm'
              }`}>
                <div className="flex-1 pr-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-800 text-sm">
                          {isLogistics ? "TRANSFER ORDER" : step.outputSku}
                        </h4>
                        {isProcessing && (
                          <span className="text-[8px] font-black bg-indigo-600 text-white px-1.5 py-0.5 rounded animate-pulse">
                            {isLogistics ? 'EXECUTING TRANSFER' : 'SYSTEM PROCESSING'}
                          </span>
                        )}
                        {isLogistics && !isProcessing && (
                          <span className="text-[8px] font-black bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">
                            INTER-WHSE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {isLogistics ? "Transfer to Distribution Center" : sku.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-700">
                        {step.completedQty.toLocaleString()} <span className="text-slate-400 font-normal">/ {step.plannedQty.toLocaleString()}</span>
                      </p>
                      <p className={`text-[10px] font-bold ${isLogistics ? 'text-blue-500' : 'text-indigo-500'}`}>{progress.toFixed(1)}%</p>
                    </div>
                  </div>
                  
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${isLogistics ? 'bg-blue-400' : 'bg-indigo-500'}`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {!isProcessing && (
                  <button 
                    onClick={() => onCompleteStep(index)}
                    className={`px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all shadow-sm active:scale-95 border ${
                      isLogistics 
                        ? 'bg-white border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600'
                        : 'bg-white border-indigo-200 text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600'
                    }`}
                  >
                    <i className={`fas ${isLogistics ? 'fa-truck-arrow-right' : 'fa-plus'} mr-1`}></i> 
                    {isLogistics ? 'Post Transfer' : 'Report Production'}
                  </button>
                )}
                
                {isProcessing && (
                  <div className="flex items-center justify-center px-4">
                    <i className={`fas ${isLogistics ? 'fa-truck' : 'fa-circle-notch'} fa-spin text-indigo-500`}></i>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WorkOrderPanel;
