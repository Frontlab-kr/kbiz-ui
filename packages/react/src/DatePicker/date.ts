/** 날짜 문자열 처리. 값은 항상 `YYYY-MM-DD`(ISO) 문자열이다. 날짜 라이브러리를 쓰지 않는다. */

/** 화면 표시 형식 */
export type DateFormat = 'YYYY.MM.DD' | 'YYYY-MM-DD';

export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

const pad = (n: number) => String(n).padStart(2, '0');

export function separatorOf(format: DateFormat): string {
  return format === 'YYYY-MM-DD' ? '-' : '.';
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/** 연·월·일(월은 1부터)을 ISO 문자열로. */
export function toISO(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${pad(month)}-${pad(day)}`;
}

export interface DateParts {
  year: number;
  month: number;
  day: number;
}

/** ISO 문자열을 연·월·일로. 실제로 없는 날짜(2월 30일 등)면 null. */
export function parseISO(iso: string | null | undefined): DateParts | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function isValidISO(iso: string | null | undefined): iso is string {
  return parseISO(iso) !== null;
}

/** ISO 값을 화면 형식으로. 잘못된 값이면 빈 문자열. */
export function formatDate(iso: string | null | undefined, format: DateFormat = 'YYYY.MM.DD'): string {
  const p = parseISO(iso);
  if (!p) return '';
  const sep = separatorOf(format);
  return `${String(p.year).padStart(4, '0')}${sep}${pad(p.month)}${sep}${pad(p.day)}`;
}

/**
 * 사람이 입력한 글자를 ISO 값으로. `20261204`, `2026.12.04`, `2026-12-4`, `2026/12/04`를 받는다.
 * 날짜가 아니면 null.
 */
export function parseDateInput(text: string): string | null {
  const t = text.trim();
  let m = /^(\d{4})(\d{2})(\d{2})$/.exec(t);
  if (!m) m = /^(\d{4})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(\d{1,2})\.?$/.exec(t);
  if (!m) return null;
  const iso = toISO(Number(m[1]), Number(m[2]), Number(m[3]));
  return isValidISO(iso) ? iso : null;
}

/**
 * 입력 중인 글자를 정리한다. 숫자만 치면 구분자를 자동으로 넣는다(`202612` → `2026.12`).
 * 구분자는 표시 형식의 것으로 바꾼다.
 */
export function formatDateTyping(raw: string, format: DateFormat = 'YYYY.MM.DD'): string {
  const sep = separatorOf(format);
  const cleaned = raw.replace(/[^\d.\-/ ]/g, '').replace(/[.\-/ ]+/g, sep);
  const parts = cleaned.split(sep);
  // 앞부분이 표준 자릿수(4, 2)를 지키면 숫자를 모아 다시 묶는다.
  const standard = parts.length <= 3 && parts.slice(0, -1).every((p, i) => p.length === [4, 2][i]);
  if (standard) {
    const digits = parts.join('').slice(0, 8);
    let out = digits.slice(0, 4);
    if (digits.length > 4) out += sep + digits.slice(4, 6);
    if (digits.length > 6) out += sep + digits.slice(6, 8);
    if (cleaned.endsWith(sep) && (digits.length === 4 || digits.length === 6)) out += sep;
    return out;
  }
  // "2026.1." 처럼 한 자리로 친 경우는 그대로 두고 자릿수만 제한한다.
  return parts
    .slice(0, 3)
    .map((p, i) => p.slice(0, i === 0 ? 4 : 2))
    .join(sep);
}

/** 다시 포맷한 뒤 커서 위치. 커서 앞 숫자 개수를 유지한다. */
export function caretAfterDateFormat(rawBeforeCaret: string, formatted: string): number {
  const digits = rawBeforeCaret.replace(/\D/g, '').length;
  if (digits === 0) return 0;
  let count = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i]!)) count++;
    if (count === digits) {
      // 바로 뒤가 구분자면 그 뒤로 보낸다("2026|." → "2026.|")
      return i + 1 < formatted.length && !/\d/.test(formatted[i + 1]!) && rawBeforeCaret.length >= formatted.length ? i + 2 : i + 1;
    }
  }
  return formatted.length;
}

function fromDate(d: Date): string {
  return toISO(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function toDate(iso: string): Date {
  const p = parseISO(iso)!;
  return new Date(p.year, p.month - 1, p.day);
}

/** 오늘(사용자 PC 기준) */
export function todayISO(): string {
  return fromDate(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = toDate(iso);
  d.setDate(d.getDate() + days);
  return fromDate(d);
}

/** 월을 더한다. 없는 날은 그 달 마지막 날로 맞춘다(1월 31일 + 1개월 = 2월 28일). */
export function addMonths(iso: string, months: number): string {
  const p = parseISO(iso)!;
  const total = p.year * 12 + (p.month - 1) + months;
  const year = Math.floor(total / 12);
  const month = (total % 12) + 1;
  return toISO(year, month, Math.min(p.day, daysInMonth(year, month)));
}

export function addYears(iso: string, years: number): string {
  return addMonths(iso, years * 12);
}

/** 요일. 0 = 일요일 */
export function dayOfWeek(iso: string): number {
  return toDate(iso).getDay();
}

/** 날짜를 화면 읽기용 문장으로. "2026년 12월 4일 금요일" */
export function describeDate(iso: string): string {
  const p = parseISO(iso)!;
  return `${p.year}년 ${p.month}월 ${p.day}일 ${WEEKDAYS[dayOfWeek(iso)]}요일`;
}

/** 달력 날짜 버튼이 읽히는 이름. 화면 글자(일)로 시작한다. 예: `25일 2026년 12월 금요일 성탄절` */
export function dayLabel(iso: string, holiday?: string): string {
  const p = parseISO(iso)!;
  return `${p.day}일 ${p.year}년 ${p.month}월 ${WEEKDAYS[dayOfWeek(iso)]}요일${holiday ? ` ${holiday}` : ''}`;
}

/** 해당 월 달력 6주(42칸). 앞뒤 달 날짜를 포함한다. */
export function monthMatrix(year: number, month: number): string[][] {
  const first = toISO(year, month, 1);
  const start = addDays(first, -dayOfWeek(first));
  const weeks: string[][] = [];
  for (let w = 0; w < 6; w++) {
    const week: string[] = [];
    for (let d = 0; d < 7; d++) week.push(addDays(start, w * 7 + d));
    weeks.push(week);
  }
  return weeks;
}

/** min·max 범위로 제한 (ISO 문자열은 글자 비교로 순서를 비교할 수 있다) */
export function clampDate(iso: string, min?: string, max?: string): string {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}
