import { useState } from 'react';
import type { Asset, AssetType } from '../types/asset';
import { ASSET_TYPE_LABELS } from '../types/asset';
import { formatKRW, formatNumber, isPositive } from '../utils/format';

interface Props {
  assets: Asset[];
  onAdd: () => void;
  onEdit: (asset: Asset) => void;
  onDelete: (id: string) => void;
}

type FilterType = 'all' | 'domestic_stock' | 'foreign_stock';

const FILTER_LABELS: Record<FilterType, string> = {
  all: '전체',
  domestic_stock: '국내주식',
  foreign_stock: '해외주식',
};

export default function AssetTable({ assets, onAdd, onEdit, onDelete }: Props) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'all' ? assets : assets.filter(a => a.type === filter);

  const brokers = ['전체', ...Array.from(new Set(assets.map(a => a.broker).filter(Boolean))) as string[]];
  const [brokerTab, setBrokerTab] = useState('전체');

  const displayed = brokerTab === '전체' ? filtered : filtered.filter(a => a.broker === brokerTab);

  return (
    <div className="bg-white rounded-2xl border border-stone-200">
      {/* 헤더 */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
        <h2 className="text-base font-semibold text-stone-800">보유 종목</h2>
        <div className="flex items-center gap-2">
          {(['all', 'domestic_stock', 'foreign_stock'] as FilterType[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors
                ${filter === f
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
            >
              {FILTER_LABELS[f]}
            </button>
          ))}
          <button
            onClick={onAdd}
            className="px-4 py-1.5 rounded-lg text-sm font-medium border border-stone-200 text-stone-600 hover:bg-stone-50 transition-colors"
          >
            + 종목 추가 ↗
          </button>
        </div>
      </div>

      {/* 증권사 탭 */}
      <div className="flex items-center gap-1 px-6 pt-3 border-b border-stone-100">
        {brokers.map((broker, i) => (
          <button
            key={broker}
            onClick={() => setBrokerTab(broker)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-colors mr-2
              ${brokerTab === broker
                ? 'border-stone-800 text-stone-800'
                : 'border-transparent text-stone-400 hover:text-stone-600'
              }`}
          >
            {broker === '전체'
              ? <><span>전체</span><span className="text-xs text-stone-500 ml-1">{assets.length}</span></>
              : broker
            }
            {broker !== '전체' && i > 0 && (
              <ConnectionBadge type={assets.find(a => a.broker === broker)?.connection_type ?? 'manual'} />
            )}
          </button>
        ))}
      </div>

      {/* 테이블 헤더 */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] px-6 py-3 text-xs text-stone-400 font-medium border-b border-stone-100">
        <span>종목명 / 코드</span>
        <span className="text-center">증권사</span>
        <span className="text-right">보유수량</span>
        <span className="text-right">매수단가</span>
        <span className="text-right">현재가</span>
        <span className="text-right">매수총액</span>
        <span className="text-right">현재평가금액</span>
      </div>

      {/* 테이블 바디 */}
      {displayed.length === 0 ? (
        <div className="py-16 text-center text-stone-400 text-sm">
          보유 종목이 없습니다.
        </div>
      ) : (
        displayed.map(asset => (
          <AssetRow key={asset.id} asset={asset} onEdit={onEdit} onDelete={onDelete} />
        ))
      )}
    </div>
  );
}

function ConnectionBadge({ type }: { type: 'api' | 'manual' }) {
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded
      ${type === 'api' ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-500'}`}>
      {type === 'api' ? 'API' : '수동'}
    </span>
  );
}

function AssetRow({ asset, onEdit, onDelete }: { asset: Asset; onEdit: (a: Asset) => void; onDelete: (id: string) => void }) {
  const purchaseTotal = asset.purchase_price * asset.quantity;
  const currentTotal = asset.current_price * asset.quantity;
  const pnl = currentTotal - purchaseTotal;
  const positive = isPositive(pnl);

  return (
    <div
      className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr] px-6 py-4 border-b border-stone-50 hover:bg-stone-50 transition-colors group cursor-pointer"
      onClick={() => onEdit(asset)}
    >
      {/* 종목명/코드 */}
      <div>
        <p className="text-sm font-semibold text-stone-800">{asset.name}</p>
        {asset.ticker && <p className="text-xs text-stone-400 mt-0.5">{asset.ticker}</p>}
        {!asset.ticker && <p className="text-xs text-stone-300 mt-0.5">{ASSET_TYPE_LABELS[asset.type as AssetType]}</p>}
      </div>

      {/* 증권사 */}
      <div className="flex items-center justify-center gap-1.5">
        <span className="text-sm text-stone-600">{asset.broker ?? '-'}</span>
        {asset.broker && <ConnectionBadge type={asset.connection_type} />}
      </div>

      {/* 보유수량 */}
      <div className="text-right">
        <span className="text-sm text-stone-700">{formatNumber(asset.quantity)}주</span>
      </div>

      {/* 매수단가 */}
      <div className="text-right">
        <span className="text-sm text-stone-700">{formatKRW(asset.purchase_price)}</span>
      </div>

      {/* 현재가 */}
      <div className="text-right">
        <span className={`text-sm font-medium ${positive ? 'text-red-700' : 'text-blue-600'}`}>
          {formatKRW(asset.current_price)}
        </span>
      </div>

      {/* 매수총액 */}
      <div className="text-right">
        <span className="text-sm text-stone-700">{formatKRW(purchaseTotal)}</span>
      </div>

      {/* 현재평가금액 */}
      <div className="text-right flex items-center justify-end gap-2">
        <span className={`text-sm font-semibold ${positive ? 'text-red-700' : 'text-blue-600'}`}>
          {formatKRW(currentTotal)}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(asset.id); }}
          className="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-red-400 text-xs transition-opacity ml-1"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
