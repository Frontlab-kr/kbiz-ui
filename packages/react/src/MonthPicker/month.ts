/** 연월 문자열 처리. 값은 항상 `YYYY-MM` 문자열이다. */

/** 화면 표시 형식 */
export type MonthFormat = 'YYYY.MM' | 'YYYY-MM';

export interface MonthParts {
  year: number;
  month: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

const sepOf = (format: MonthFormat) => (format === 'YYYY-MM' ? '-' : '.');

/** 연·월(월은 1부터)을 `YYYY-MM`으로 */
export function toMonthValue(year: number, month: number): string {
  return `${String(year).padStart(4, '0')}-${pad(month)}`;
}

/** `YYYY-MM`을 연·월로. 잘못된 값이면 null. */
export function parseMonth(value: string | null | undefined): MonthParts | null {
  if (!value) return null;
  const m = /^(\d{4})-(\d{2})$/.exec(value);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  if (year < 1 || month < 1 || month > 12) return null;
  return { year, month };
}

/** 값을 화면 형식으로. 잘못된 값이면 빈 문자열. */
export function formatMonth(value: string | null | undefined, format: MonthFormat = 'YYYY.MM'): string {
  const p = parseMonth(value);
  if (!p) return '';
  return `${String(p.year).padStart(4, '0')}${sepOf(format)}${pad(p.month)}`;
}

/** 사람이 입력한 글자를 `YYYY-MM`으로. `202612`, `2026.12`, `2026-1`, `2026/12`를 받는다. */
export function parseMonthInput(text: string): string | null {
  const t = text.trim();
  let m = /^(\d{4})(\d{2})$/.exec(t);
  if (!m) m = /^(\d{4})\s*[.\-/]\s*(\d{1,2})\.?$/.exec(t);
  if (!m) return null;
  const value = toMonthValue(Number(m[1]), Number(m[2]));
  return parseMonth(value) ? value : null;
}

/** 입력 중인 글자를 정리한다. 숫자만 치면 구분자를 넣는다(`202612` → `2026.12`). */
export function formatMonthTyping(raw: string, format: MonthFormat = 'YYYY.MM'): string {
  const sep = sepOf(format);
  const cleaned = raw.replace(/[^\d.\-/ ]/g, '').replace(/[.\-/ ]+/g, sep);
  const parts = cleaned.split(sep);
  if (parts.length === 1 || (parts.length === 2 && parts[0]!.length === 4 && parts[1]!.length === 2)) {
    const digits = parts.join('').slice(0, 6);
    let out = digits.slice(0, 4);
    if (digits.length > 4) out += sep + digits.slice(4, 6);
    if (cleaned.endsWith(sep) && digits.length === 4) out += sep;
    return out;
  }
  // "2026.1"처럼 한 자리로 친 경우는 그대로 두고 자릿수만 제한한다.
  return parts
    .slice(0, 2)
    .map((p, i) => p.slice(0, i === 0 ? 4 : 2))
    .join(sep);
}

/** 월을 더한다 */
export function addMonthValue(value: string, months: number): string {
  const p = parseMonth(value)!;
  const total = p.year * 12 + (p.month - 1) + months;
  return toMonthValue(Math.floor(total / 12), (total % 12) + 1);
}

/** 이번 달(사용자 PC 기준) */
export function currentMonth(): string {
  const d = new Date();
  return toMonthValue(d.getFullYear(), d.getMonth() + 1);
}

/** 범위 안으로 맞춘다 */
export function clampMonth(value: string, min?: string, max?: string): string {
  if (min !== undefined && value < min) return min;
  if (max !== undefined && value > max) return max;
  return value;
}
