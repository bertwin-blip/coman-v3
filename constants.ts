
import { SKU, SkuType, WorkOrder, WorkOrderStep } from './types';

export const SKUS: Record<string, SKU> = {
  OFFICE_DESK_DELUXE: {
    id: 'OFFICE_DESK_DELUXE',
    name: 'Deluxe Oak Office Desk',
    description: 'Finished premium desk with dual drawer units',
    type: SkuType.FINISHED_GOOD,
    location: 'Main Warehouse',
    bom: [
      { sku: 'DESK_TOP', qty: 1 },
      { sku: 'DESK_LEGS_SET', qty: 1 },
      { sku: 'DRAWER_ASSEMBLY', qty: 2 }
    ]
  },
  DRAWER_ASSEMBLY: {
    id: 'DRAWER_ASSEMBLY',
    name: 'Drawer Assembly Kit',
    description: 'Wood drawer box with hardware installed',
    type: SkuType.INTERMEDIATE,
    location: 'Assembly Area',
    bom: [
      { sku: 'WOOD_DRAWER_UNIT', qty: 1 },
      { sku: 'DRAWER_HARDWARE_KIT', qty: 1 }
    ]
  },
  WOOD_DRAWER_UNIT: {
    id: 'WOOD_DRAWER_UNIT',
    name: 'Wood Drawer Box (Assembled)',
    description: 'Raw wood box structure',
    type: SkuType.INTERMEDIATE,
    location: 'Wood Shop',
    bom: [
      { sku: 'WOOD_PANEL', qty: 4 },
      { sku: 'DRAWER_BASE', qty: 1 }
    ]
  },
  DESK_TOP: {
    id: 'DESK_TOP',
    name: 'Solid Oak Desk Top',
    description: '60x30 Oak surface',
    type: SkuType.RAW_MATERIAL,
    location: 'Raw Material Rack'
  },
  DESK_LEGS_SET: {
    id: 'DESK_LEGS_SET',
    name: 'Steel Leg Set',
    description: 'Industrial black steel legs',
    type: SkuType.RAW_MATERIAL,
    location: 'Raw Material Rack'
  },
  WOOD_PANEL: {
    id: 'WOOD_PANEL',
    name: 'Oak Side Panel',
    description: 'Pre-cut oak paneling for drawers',
    type: SkuType.RAW_MATERIAL,
    location: 'Wood Shop'
  },
  DRAWER_HARDWARE_KIT: {
    id: 'DRAWER_HARDWARE_KIT',
    name: 'Drawer Hardware Kit',
    description: 'Includes 1x Handle, 2x Slides',
    type: SkuType.RAW_MATERIAL,
    location: 'Hardware Bin'
  },
  DRAWER_BASE: {
    id: 'DRAWER_BASE',
    name: 'Plywood Drawer Base',
    description: 'Internal base board',
    type: SkuType.RAW_MATERIAL,
    location: 'Wood Shop'
  }
};

export const INITIAL_WORK_ORDER: WorkOrder = {
  id: 'WO-2024-DESK',
  producedSku: 'OFFICE_DESK_DELUXE',
  plannedQty: 50,
  productionLocation: 'WOOD_SHOP_A',
  destinationWarehouse: 'DISTRIBUTION_CTR',
  expectedCompletionDate: '2026-05-20'
};

export const INITIAL_STEPS: WorkOrderStep[] = [
  {
    id: 'STEP-1',
    sequence: 1,
    outputSku: 'WOOD_DRAWER_UNIT',
    plannedQty: 100,
    completedQty: 0
  },
  {
    id: 'STEP-2',
    sequence: 2,
    outputSku: 'DRAWER_ASSEMBLY',
    plannedQty: 100,
    completedQty: 0
  },
  {
    id: 'STEP-3',
    sequence: 3,
    outputSku: 'OFFICE_DESK_DELUXE',
    plannedQty: 50,
    completedQty: 0
  },
  {
    id: 'STEP-4',
    sequence: 4,
    outputSku: 'OFFICE_DESK_DELUXE',
    plannedQty: 50,
    completedQty: 0,
    isLogistics: true
  }
];

export const INITIAL_INVENTORY: Record<string, number> = {
  DESK_TOP: 60,
  DESK_LEGS_SET: 60,
  WOOD_PANEL: 500,
  DRAWER_HARDWARE_KIT: 200,
  DRAWER_BASE: 120,
  WOOD_DRAWER_UNIT: 0,
  DRAWER_ASSEMBLY: 0,
  OFFICE_DESK_DELUXE: 0
};
