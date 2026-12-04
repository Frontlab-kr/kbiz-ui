/** 숫자 입력 문자열 처리. 화면 표시와 값 변환을 맡는다. */

export interface NumberFormatOptions {
  /** 소수점 아래 자릿수 */
  precision: number;
  /** 음수 허용 */
  allowNegative: boolean;
  /** 천 단위 콤마 */
  useGrouping: boolean;
}

/** 안전하게 다룰 수 있는 정수부 최대 자릿수 (Number.MAX_SAFE_INTEGER 이하) */
const MAX_INT_DIGITS = 15;

function group(intPart: string, useGrouping: boolean): string {
  return useGrouping ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : intPart;
}

/**
 * 입력 중인 글자를 정리해 화면에 보일 문자열로 만든다.
 * 숫자·소수점·음수 기호 외의 글자(콤마, '원', '₩', 공백 등)는 버린다.
 * 소수점만 찍은 상태("12.")처럼 입력 중간 상태는 그대로 둔다.
 */
export function formatTyping(raw: string, opts: NumberFormatOptions): string {
  const negative = opts.allowNegative && /^\s*-/.test(raw);
  let body = raw.replace(/[^\d.]/g, '');

  let intPart = body;
  let fraction: string | null = null;
  const dot = body.indexOf('.');
  if (dot !== -1 && opts.precision > 0) {
    intPart = body.slice(0, dot);
    fraction = body.slice(dot + 1).replace(/\./g, '').slice(0, opts.precision);
  } else {
    intPart = body.replace(/\./g, '');
  }

  intPart = intPart.replace(/^0+(?=\d)/, '').slice(0, MAX_INT_DIGITS);
  if (intPart === '' && fraction !== null) intPart = '0';

  const sign = negative ? '-' : '';
  if (intPart === '' && fraction === null) return sign;
  return sign + group(intPart, opts.useGrouping) + (fraction !== null ? `.${fraction}` : '');
}

/** 화면 문자열을 숫자로 바꾼다. 비어 있거나 "-"뿐이면 null. */
export function parseNumber(text: string): number | null {
  const cleaned = text.replace(/,/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

/** 확정된 숫자를 화면 문자열로 바꾼다. 소수 자릿수를 맞춘다. */
export function formatValue(value: number | null, opts: NumberFormatOptions): string {
  if (value === null || !Number.isFinite(value)) return '';
  const fixed = Math.abs(value).toFixed(opts.precision);
  const [intPart = '0', fraction] = fixed.split('.');
  const sign = value < 0 && Number(fixed) !== 0 ? '-' : '';
  return sign + group(intPart, opts.useGrouping) + (fraction ? `.${fraction}` : '');
}

/** 소수 자릿수에 맞춰 반올림 */
export function roundTo(value: number, precision: number): number {
  const f = 10 ** precision;
  return Math.round(value * f) / f;
}

export function clamp(value: number, min?: number, max?: number): number {
  if (min !== undefined && value < min) return min;
  if (max !== undefined && value > max) return max;
  return value;
}

/**
 * 다시 포맷한 뒤 커서 위치를 계산한다.
 * 커서 앞에 있던 "의미 있는 글자"(숫자·소수점·음수 기호) 수를 유지한다.
 */
export function caretAfterFormat(rawBeforeCaret: string, formatted: string): number {
  const significant = rawBeforeCaret.replace(/[^\d.-]/g, '').length;
  if (significant === 0) return formatted.startsWith('-') && rawBeforeCaret.includes('-') ? 1 : 0;
  let count = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (/[\d.-]/.test(formatted[i]!)) count++;
    if (count === significant) return i + 1;
  }
  return formatted.length;
}
