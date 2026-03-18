import type { Summary } from '../types/asset';
import { formatKRW, formatRate, isPositive } from '../utils/format';

interface Props {
  summary: Summary;
}

const cardStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: '16px',
  border: '1px solid #e7e5e4',
  padding: '28px 36px',
};

export default function SummaryCards({ summary }: Props) {
  const { totalCurrentValue, totalPurchaseValue, totalPnl, totalPnlRate, assetCount, brokerCount } = summary;
  const positive = isPositive(totalPnl);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
      {/* 총 평가금액 */}
      <div style={cardStyle}>
        <p className="text-sm text-stone-500 mb-2">총 평가금액</p>
        <p className="text-2xl font-bold text-stone-900 mb-1">{formatKRW(totalCurrentValue)}</p>
        <p className={`text-sm font-medium ${positive ? 'text-red-700' : 'text-blue-600'}`}>
          {positive ? '▲' : '▼'} {formatKRW(Math.abs(totalPnl))} 오늘
        </p>
      </div>

      {/* 총 매수금액 */}
      <div style={cardStyle}>
        <p className="text-sm text-stone-500 mb-2">총 매수금액</p>
        <p className="text-2xl font-bold text-stone-900 mb-1">{formatKRW(totalPurchaseValue)}</p>
        <p className="text-sm text-stone-400">투자 원금</p>
      </div>

      {/* 총 손익금액 */}
      <div style={cardStyle}>
        <p className="text-sm text-stone-500 mb-2">총 손익금액</p>
        <p className={`text-sm font-semibold mb-1 ${positive ? 'text-red-700' : 'text-blue-600'}`}>
          {positive ? '+' : '-'}
        </p>
        <p className={`text-2xl font-bold mb-2 ${positive ? 'text-red-700' : 'text-blue-600'}`}>
          {formatKRW(Math.abs(totalPnl))}
        </p>
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-md
          ${positive ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
          {positive ? '▲' : '▼'} {formatRate(Math.abs(totalPnlRate))}
        </span>
      </div>

      {/* 보유 종목 수 */}
      <div style={cardStyle}>
        <p className="text-sm text-stone-500 mb-2">보유 종목 수</p>
        <p className="text-2xl font-bold text-stone-900 mb-1">
          {assetCount} <span className="text-lg font-semibold">종목</span>
        </p>
        <p className="text-sm text-stone-400">{brokerCount}개 증권사</p>
      </div>
    </div>
  );
}
