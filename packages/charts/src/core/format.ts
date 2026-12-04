const nf = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

/** 콤마 숫자. 예: 12500000 → "12,500,000" */
export function formatNumber(value: number): string {
  return nf.format(value);
}

const UNITS: Array<[number, string]> = [
  [1e12, '조'],
  [1e8, '억'],
  [1e4, '만'],
];

/**
 * 한국식 큰 수 줄임. 축 눈금처럼 자리가 좁은 곳에 쓴다.
 * 예: 12500000 → "1,250만", 340000000 → "3.4억", 9500 → "9,500"
 */
export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  const k = UNITS.findIndex(([n]) => abs >= n);
  if (k < 0) return nf.format(value);
  const x = value / UNITS[k]![0];
  // 반올림하면 10,000이 되는 값(9,999.99만 등)은 한 단위 올려 쓴다(→ 1억).
  if (k > 0 && Math.abs(Math.round(x)) >= 1e4) return compactIn(value, UNITS[k - 1]!);
  return compactIn(value, UNITS[k]!);
}

function compactIn(value: number, [n, unit]: [number, string]): string {
  const x = value / n;
  const digits = Math.abs(x) < 10 ? 1 : 0;
  return `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: digits }).format(x)}${unit}`;
}

/**
 * 축 눈금용 줄임 형식. 가장 큰 값의 단위로 모든 눈금을 맞춘다(1억·0.5억처럼, 1억·5,000만으로 섞이지 않게).
 */
export function compactAxis(maxAbs: number): (value: number) => string {
  const unit = UNITS.find(([n]) => maxAbs >= n);
  if (!unit) return formatNumber;
  const [n, name] = unit;
  return (v: number) => (v === 0 ? '0' : `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 }).format(v / n)}${name}`);
}

/** 퍼센트. 값은 백분율 숫자로 받는다. 예: 12.34 → "12.3%" */
export function formatPercent(value: number, digits = 1): string {
  return `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: digits }).format(value)}%`;
}
