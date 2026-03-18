export const formatKRW = (value: number): string => {
  return '₩' + Math.round(value).toLocaleString('ko-KR');
};

export const formatNumber = (value: number): string => {
  return value.toLocaleString('ko-KR');
};

export const formatRate = (value: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

export const isPositive = (value: number) => value >= 0;
