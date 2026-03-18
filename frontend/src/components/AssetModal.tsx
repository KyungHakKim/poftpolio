import { useState, useEffect } from 'react';
import type { Asset, AssetFormData, AssetType, ConnectionType } from '../types/asset';
import { ASSET_TYPE_LABELS } from '../types/asset';

interface Props {
  open: boolean;
  asset?: Asset | null;
  onClose: () => void;
  onSubmit: (data: AssetFormData) => void;
}

const DEFAULT_FORM: AssetFormData = {
  name: '',
  ticker: '',
  type: 'domestic_stock',
  broker: '',
  connection_type: 'manual',
  quantity: 0,
  purchase_price: 0,
  current_price: 0,
  currency: 'KRW',
  memo: '',
};

export default function AssetModal({ open, asset, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<AssetFormData>(DEFAULT_FORM);

  useEffect(() => {
    if (asset) {
      setForm({
        name: asset.name,
        ticker: asset.ticker ?? '',
        type: asset.type,
        broker: asset.broker ?? '',
        connection_type: asset.connection_type,
        quantity: asset.quantity,
        purchase_price: asset.purchase_price,
        current_price: asset.current_price,
        currency: asset.currency,
        memo: asset.memo ?? '',
      });
    } else {
      setForm(DEFAULT_FORM);
    }
  }, [asset, open]);

  if (!open) return null;

  const set = <K extends keyof AssetFormData>(key: K, value: AssetFormData[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      ticker: form.ticker || undefined,
      broker: form.broker || undefined,
      memo: form.memo || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-stone-800">
            {asset ? '종목 수정' : '종목 추가'}
          </h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 text-lg">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs text-stone-500 mb-1">종목명 *</label>
              <input
                required
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="예: 삼성전자"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">종목코드 / 티커</label>
              <input
                value={form.ticker}
                onChange={e => set('ticker', e.target.value)}
                placeholder="예: 005930"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">자산 유형 *</label>
              <select
                value={form.type}
                onChange={e => set('type', e.target.value as AssetType)}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              >
                {Object.entries(ASSET_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">증권사</label>
              <input
                value={form.broker}
                onChange={e => set('broker', e.target.value)}
                placeholder="예: 키움증권"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">연동 방식</label>
              <select
                value={form.connection_type}
                onChange={e => set('connection_type', e.target.value as ConnectionType)}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              >
                <option value="manual">수동</option>
                <option value="api">API</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">보유수량 *</label>
              <input
                required
                type="number"
                min="0"
                step="any"
                value={form.quantity || ''}
                onChange={e => set('quantity', parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">매수단가 (₩) *</label>
              <input
                required
                type="number"
                min="0"
                step="any"
                value={form.purchase_price || ''}
                onChange={e => set('purchase_price', parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div>
              <label className="block text-xs text-stone-500 mb-1">현재가 (₩) *</label>
              <input
                required
                type="number"
                min="0"
                step="any"
                value={form.current_price || ''}
                onChange={e => set('current_price', parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-xs text-stone-500 mb-1">메모</label>
              <input
                value={form.memo}
                onChange={e => set('memo', e.target.value)}
                placeholder="선택사항"
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-stone-200 text-stone-600 rounded-lg py-2.5 text-sm font-medium hover:bg-stone-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 bg-stone-800 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-stone-700 transition-colors"
            >
              {asset ? '수정하기' : '추가하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
