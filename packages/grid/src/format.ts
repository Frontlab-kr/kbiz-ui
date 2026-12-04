import type { GridColumn, SummaryType } from './types';

export type DateFormat = 'YYYY.MM.DD' | 'YYYY-MM-DD';

/** `YYYY-MM-DD`·`YYYYMMDD`·`YYYY.MM.DD` 문자열을 표시 형식으로 바꾼다. */
export function formatDate(value: unknown, format: DateFormat): string {
  if (value == null || value === '') return '';
  const m = /^(\d{4})[-./]?(\d{2})[-./]?(\d{2})/.exec(String(value));
  if (!m) return String(value);
  const sep = format === 'YYYY.MM.DD' ? '.' : '-';
  return `${m[1]}${sep}${m[2]}${sep}${m[3]}`;
}

/** 입력한 날짜 글자를 `YYYY-MM-DD`로 맞춘다. 올바르지 않으면 null. */
export function parseDate(text: string): string | null {
  const m = /^\s*(\d{4})[-./]?(\d{1,2})[-./]?(\d{1,2})\s*$/.exec(text);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function formatNumber(value: unknown, precision = 0): string {
  if (value == null || value === '') return '';
  const n = typeof value === 'number' ? value : Number(String(value).replace(/,/g, ''));
  if (!Number.isFinite(n)) return String(value);
  return n.toLocaleString('ko-KR', { minimumFractionDigits: precision, maximumFractionDigits: precision });
}

/** 열 종류에 맞춰 화면 글자로 바꾼다(엑셀 내보내기에도 쓴다). */
export function formatValue<T>(col: GridColumn<T>, value: unknown, dateFormat: DateFormat): string {
  switch (col.type) {
    case 'number':
      return formatNumber(value, col.precision);
    case 'date':
      return formatDate(value, dateFormat);
    case 'select':
      return col.options?.find((o) => o.value === value)?.label ?? (value == null ? '' : String(value));
    case 'checkbox':
      return value ? '예' : '아니요';
    default:
      return value == null ? '' : String(value);
  }
}

export function defaultAlign<T>(col: GridColumn<T>): 'left' | 'center' | 'right' {
  if (col.align) return col.align;
  if (col.type === 'number') return 'right';
  if (col.type === 'date' || col.type === 'checkbox') return 'center';
  return 'left';
}

export function summarize(type: SummaryType, values: unknown[]): number | null {
  const nums = values.map((v) => (typeof v === 'number' ? v : Number(v))).filter((n) => Number.isFinite(n));
  switch (type) {
    case 'count':
      return values.length;
    case 'sum':
      return nums.reduce((a, b) => a + b, 0);
    case 'avg':
      return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
    case 'min':
      return nums.length ? Math.min(...nums) : null;
    case 'max':
      return nums.length ? Math.max(...nums) : null;
  }
}

export function isEmpty(value: unknown): boolean {
  return value == null || value === '' || (typeof value === 'number' && Number.isNaN(value));
}
