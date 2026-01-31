
export enum SkuType {
  FINISHED_GOOD = 'FINISHED_GOOD',
  INTERMEDIATE = 'INTERMEDIATE',
  RAW_MATERIAL = 'RAW_MATERIAL'
}

export interface BOMComponent {
  sku: string;
  qty: number;
}

export interface SKU {
  id: string;
  name: string;
  description: string;
  type: SkuType;
  location: string;
  bom?: BOMComponent[];
}

export interface WorkOrder {
  id: string;
  producedSku: string;
  plannedQty: number;
  productionLocation: string;
  destinationWarehouse: string;
  expectedCompletionDate: string;
}

export interface WorkOrderStep {
  id: string;
  sequence: number;
  outputSku: string;
  plannedQty: number;
  completedQty: number;
  isLogistics?: boolean;
}

export interface AssemblyOrder {
  id: string;
  stepId?: string;
  outputSku: string;
  qtyProduced: number;
  timestamp: string;
  type: 'SYSTEM_GENERATED' | 'USER_GENERATED' | 'TRANSFER_ORDER' | 'PURCHASE_ORDER';
}

export interface InventoryItem {
  sku: string;
  onHand: number;
}

export interface AppState {
  inventory: Record<string, number>;
  lastDeltas: Record<string, number>;
  steps: WorkOrderStep[];
  assemblyOrders: AssemblyOrder[];
}
