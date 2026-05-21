export interface ChargingStation {
  id: string;
  name: string;
  region: string;
  successRate: number;
  abnormalOrders: number;
  totalOrders: number;
  address: string;
  details?: ChargingUnit[];
}

export interface ChargingUnit {
  id: string;
  name: string;
  sn: string;
  successRate: number;
  abnormalOrders: number;
  mainReason: string;
  address: string;
}

export interface DailyMetric {
  time: string;
  rate: number;
}

export interface AnomalyReason {
  name: string;
  value: number;
  color: string;
}
