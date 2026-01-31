
import React, { useState, useMemo, useEffect } from 'react';
import { 
  AppState, 
  WorkOrderStep, 
  AssemblyOrder, 
  SkuType 
} from './types';
import { 
  SKUS, 
  INITIAL_WORK_ORDER, 
  INITIAL_STEPS, 
  INITIAL_INVENTORY 
} from './constants';
import InventoryPanel from './components/InventoryPanel';
import WorkOrderPanel from './components/WorkOrderPanel';
import ReceiptModal from './components/ReceiptModal';
import StepCompletionModal from './components/StepCompletionModal';
import AssemblyOrderLogs from './components/AssemblyOrderLogs';
import DevLogicPanel from './components/DevLogicPanel';
import SimulationVisualizer from './components/SimulationVisualizer';
import PurchaseModal from './components/PurchaseModal';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    inventory: INITIAL_INVENTORY,
    lastDeltas: {},
    steps: INITIAL_STEPS,
    assemblyOrders: [],
  });

  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [purchaseSku, setPurchaseSku] = useState<string | null>(null);
  const [receiveQty, setReceiveQty] = useState<number>(5);
  
  // Interaction & Simulation states
  const [processingStepIndex, setProcessingStepIndex] = useState<number | null>(null);
  const [hoveredStepIndex, setHoveredStepIndex] = useState<number | null>(null);
  const [simulationMessage, setSimulationMessage] = useState("");
  const [simDelay, setSimDelay] = useState(4000); // Default set to 4s (Audit Mode)

  const stats = useMemo(() => {
    const totalPlanned = INITIAL_WORK_ORDER.plannedQty;
    const totalCompleted = state.steps.find(s => s.outputSku === INITIAL_WORK_ORDER.producedSku && !s.isLogistics)?.completedQty || 0;
    return {
      totalPlanned,
      totalCompleted,
      progress: Math.min((totalCompleted / totalPlanned) * 100, 100)
    };
  }, [state.steps]);

  const highlightedSkus = useMemo(() => {
    const activeIdx = processingStepIndex ?? activeStepIndex ?? hoveredStepIndex;
    if (activeIdx === null) return [];
    
    const step = state.steps[activeIdx];
    const sku = SKUS[step.outputSku];
    return sku.bom?.map(b => b.sku) || [];
  }, [processingStepIndex, activeStepIndex, hoveredStepIndex, state.steps]);

  const executeStepLogic = (prev: AppState, stepIndex: number, amount: number, isSystem: boolean) => {
    const newInventory = { ...prev.inventory };
    const newSteps = [...prev.steps];
    const newAOs = [...prev.assemblyOrders];
    const timestamp = new Date().toISOString();
    const currentDeltas: Record<string, number> = {};

    const step = newSteps[stepIndex];
    const sku = SKUS[step.outputSku];
    
    if (!step.isLogistics && sku.bom) {
      sku.bom.forEach(component => {
        const consumed = component.qty * amount;
        newInventory[component.sku] = (newInventory[component.sku] || 0) - consumed;
        currentDeltas[component.sku] = (currentDeltas[component.sku] || 0) - consumed;
      });
    }

    if (!step.isLogistics) {
      newInventory[step.outputSku] = (newInventory[step.outputSku] || 0) + amount;
      currentDeltas[step.outputSku] = (currentDeltas[step.outputSku] || 0) + amount;
    }

    newSteps[stepIndex] = { ...step, completedQty: step.completedQty + amount };

    newAOs.unshift({
      id: step.isLogistics ? `TO-${Date.now()}` : `AO-${Date.now()}-${step.id}`,
      stepId: step.id,
      outputSku: step.outputSku,
      qtyProduced: amount,
      timestamp,
      type: step.isLogistics ? 'TRANSFER_ORDER' : (isSystem ? 'SYSTEM_GENERATED' : 'USER_GENERATED')
    });

    return {
      inventory: newInventory,
      lastDeltas: currentDeltas,
      steps: newSteps,
      assemblyOrders: newAOs
    };
  };

  const handlePurchase = (skuId: string, qty: number) => {
    setState(prev => {
      const newInventory = { ...prev.inventory };
      const newAOs = [...prev.assemblyOrders];
      const currentDeltas: Record<string, number> = {};

      newInventory[skuId] = (newInventory[skuId] || 0) + qty;
      currentDeltas[skuId] = qty;

      newAOs.unshift({
        id: `PO-${Date.now()}`,
        outputSku: skuId,
        qtyProduced: qty,
        timestamp: new Date().toISOString(),
        type: 'PURCHASE_ORDER'
      });

      return {
        ...prev,
        inventory: newInventory,
        lastDeltas: currentDeltas,
        assemblyOrders: newAOs
      };
    });
    setPurchaseSku(null);
  };

  const handleReceive = async (qty: number, automate: boolean) => {
    setIsReceiptModalOpen(false);

    if (!automate) {
      setState(prev => {
        const s1 = executeStepLogic(prev, 2, qty, false);
        return executeStepLogic(s1, 3, qty, false);
      });
      return;
    }

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    const totalDesks = qty;
    const neededAssemblies = totalDesks * 2;
    const neededDrawerBoxes = neededAssemblies * 1; 

    setProcessingStepIndex(0);
    setSimulationMessage(`WOOD SHOP: Milling panels for ${neededDrawerBoxes} Drawer Boxes`);
    await sleep(simDelay);
    setState(prev => executeStepLogic(prev, 0, neededDrawerBoxes, true));
    
    setProcessingStepIndex(1);
    setSimulationMessage(`ASSEMBLY: Installing hardware on ${neededAssemblies} units`);
    await sleep(simDelay);
    setState(prev => executeStepLogic(prev, 1, neededAssemblies, true));
    
    setProcessingStepIndex(2);
    setSimulationMessage(`FINAL FIT: Mounting units to ${totalDesks} Desk Frames`);
    await sleep(simDelay);
    setState(prev => executeStepLogic(prev, 2, totalDesks, false));

    setProcessingStepIndex(3);
    setSimulationMessage(`LOGISTICS: Executing TRANSFER ORDER for ${totalDesks} Desks`);
    await sleep(simDelay);
    setState(prev => executeStepLogic(prev, 3, totalDesks, true));

    setProcessingStepIndex(null);
    setSimulationMessage("");
  };

  const handleManualStepComplete = (stepIndex: number, qty: number) => {
    setState(prev => executeStepLogic(prev, stepIndex, qty, false));
    setActiveStepIndex(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <i className="fas fa-hammer text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Furniture Production Engine</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Prototype v1.0 • End-to-End Fulfillment</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-sm font-semibold text-indigo-600">{stats.progress.toFixed(0)}% Complete</p>
            <div className="w-48 h-2 bg-slate-100 rounded-full mt-1 overflow-hidden border">
              <div 
                className="h-full bg-indigo-500 transition-all duration-500 ease-out" 
                style={{ width: `${stats.progress}%` }}
              />
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
            title="Reset Simulation"
          >
            <i className="fas fa-rotate"></i>
          </button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-6 p-8 pb-32">
        <section className="col-span-8 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Work Order ID</p>
              <p className="text-lg font-bold text-slate-800">{INITIAL_WORK_ORDER.id}</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Target Product</p>
              <p className="text-lg font-bold text-slate-800">{INITIAL_WORK_ORDER.producedSku}</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Production Location</p>
              <div className="flex items-center gap-2">
                 <i className="fas fa-industry text-slate-400 text-xs"></i>
                 <p className="text-lg font-bold text-slate-800">{INITIAL_WORK_ORDER.productionLocation}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <i className="fas fa-list-check text-indigo-500"></i>
                Production & Logistics Steps
              </h2>
              <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-lg border">
                <input 
                  type="number" 
                  value={receiveQty} 
                  onChange={(e) => setReceiveQty(Number(e.target.value))}
                  disabled={processingStepIndex !== null}
                  className="w-20 px-3 py-1.5 rounded-md border text-center font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  min="1"
                  max="100"
                />
                <button 
                  onClick={() => setIsReceiptModalOpen(true)}
                  disabled={processingStepIndex !== null}
                  className="bg-indigo-600 text-white px-5 py-1.5 rounded-md text-sm font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-md flex items-center gap-2 disabled:bg-slate-400"
                >
                  <i className="fas fa-download"></i>
                  Receive Finished Desks
                </button>
              </div>
            </div>

            <WorkOrderPanel 
              steps={state.steps} 
              onCompleteStep={(idx) => setActiveStepIndex(idx)}
              onHoverStep={setHoveredStepIndex}
              processingStepIndex={processingStepIndex}
            />
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i className="fas fa-file-invoice text-indigo-500"></i>
              Execution History (AOs, TOs, & POs)
            </h2>
            <AssemblyOrderLogs assemblyOrders={state.assemblyOrders} />
          </div>
        </section>

        <section className="col-span-4 space-y-6">
          <InventoryPanel 
            inventory={state.inventory} 
            deltas={state.lastDeltas} 
            highlightedSkus={highlightedSkus}
            onPurchase={(sku) => setPurchaseSku(sku)}
          />
          <DevLogicPanel />
        </section>
      </main>

      <ReceiptModal 
        isOpen={isReceiptModalOpen} 
        onClose={() => setIsReceiptModalOpen(false)} 
        onConfirm={handleReceive}
        qty={receiveQty}
        inventory={state.inventory}
        onOpenPurchase={(sku) => setPurchaseSku(sku)}
      />

      <StepCompletionModal
        isOpen={activeStepIndex !== null}
        step={activeStepIndex !== null ? state.steps[activeStepIndex] : null}
        stepIndex={activeStepIndex || 0}
        onClose={() => setActiveStepIndex(null)}
        onConfirm={handleManualStepComplete}
      />

      <PurchaseModal
        isOpen={purchaseSku !== null}
        skuId={purchaseSku}
        onClose={() => setPurchaseSku(null)}
        onConfirm={handlePurchase}
      />

      <SimulationVisualizer 
        activeStep={processingStepIndex} 
        totalSteps={4} 
        message={simulationMessage}
        delay={simDelay}
        onDelayChange={setSimDelay}
      />
    </div>
  );
};

export default App;
