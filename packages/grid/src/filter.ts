import { formatValue, type DateFormat } from './format';
import type { GridColumn } from './types';

/** 열 필터 값. 글자 열은 포함 검색어, 선택·체크 열은 고른 값. 빈 값은 필터 없음. */
export type GridFilters = Record<string, string>;

const digits = (s: string) => s.replace(/\D/g, '');

/** 한 칸이 필터 값과 맞는지. 글자는 대소문자·앞뒤 공백을 무시하고 포함 여부를 본다. */
export function matchFilter<T>(col: GridColumn<T>, value: unknown, filter: string, dateFormat: DateFormat): boolean {
  if (filter === '') return true;
  if (col.type === 'select') return String(value ?? '') === filter;
  if (col.type === 'checkbox') return (filter === 'Y') === !!value;
  const needle = filter.trim().toLowerCase();
  if (!needle) return true;
  const shown = formatValue(col, value, dateFormat).toLowerCase();
  const raw = value == null ? '' : String(value).toLowerCase();
  if (shown.includes(needle) || raw.includes(needle)) return true;
  // 숫자·날짜는 구분자 없이 쳐도 찾는다(예: 202612 → 2026.12.xx, 1500000 → 1,500,000).
  if ((col.type === 'number' || col.type === 'date') && /\d/.test(needle) && !/[^\d.,\-\s/]/.test(needle)) {
    return digits(shown).includes(digits(needle)) || digits(raw).includes(digits(needle));
  }
  return false;
}

export function hasActiveFilter(filters: GridFilters): boolean {
  return Object.values(filters).some((v) => v !== '' && v != null);
}
