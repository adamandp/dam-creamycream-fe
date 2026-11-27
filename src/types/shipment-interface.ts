export interface ShipmentCostDto { origin: number; destination: number; weight: number; }

export interface ShipmentMethodRes {
  name: string;
  code: string;
  service: string;
  description: string;
  cost: number;
  etd: string;
}
