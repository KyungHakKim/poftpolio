export type AssetType = 'domestic_stock' | 'foreign_stock' | 'etf' | 'fund' | 'deposit' | 'cash';
export type ConnectionType = 'api' | 'manual';

export interface Asset {
  id: string;
  name: string;
  ticker?: string;
  type: AssetType;
  broker?: string;
  connection_type: ConnectionType;
  quantity: number;
  purchase_price: number;
  current_price: number;
  currency: string;
  memo?: string;
  created_at: string;
  updated_at: string;
}

export interface AssetFormData {
  name: string;
  ticker?: string;
  type: AssetType;
  broker?: string;
  connection_type: ConnectionType;
  quantity: number;
  purchase_price: number;
  current_price: number;
  currency: string;
  memo?: string;
}

export interface Summary {
  totalCurrentValue: number;
  totalPurchaseValue: number;
  totalPnl: number;
  totalPnlRate: number;
  assetCount: number;
  brokerCount: number;
  byType: Partial<Record<AssetType, number>>;
}

export const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  domestic_stock: '국내주식',
  foreign_stock: '해외주식',
  etf: 'ETF',
  fund: '펀드',
  deposit: '예금/적금',
  cash: '현금',
};
