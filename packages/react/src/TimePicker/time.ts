/** 시각 문자열 처리. 값은 항상 24시간 `HH:mm` 또는 `HH:mm:ss` 문자열이다. */

/** 값·표시 형식 */
export type TimeFormat = 'HH:mm' | 'HH:mm:ss';

export interface TimeParts {
  /** 0~23 */
  hour: number;
  minute: number;
  second: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const hasSeconds = (format: TimeFormat) => format === 'HH:mm:ss';

/** 시·분·초를 값으로 */
export function toTimeValue(p: TimeParts, format: TimeFormat = 'HH:mm'): string {
  return hasSeconds(format) ? `${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}` : `${pad(p.hour)}:${pad(p.minute)}`;
}

/** 값을 시·분·초로. 잘못된 값이면 null. */
export function parseTime(value: string | null | undefined): TimeParts | null {
  if (!value) return null;
  const m = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  const second = Number(m[3] ?? 0);
  if (hour > 23 || minute > 59 || second > 59) return null;
  return { hour, minute, second };
}

/** 값을 화면 글자로. `use12Hours`면 `오후 02:30`. 잘못된 값이면 빈 문자열. */
export function formatTime(value: string | null | undefined, format: TimeFormat = 'HH:mm', use12Hours = false): string {
  const p = parseTime(value);
  if (!p) return '';
  if (!use12Hours) return toTimeValue(p, format);
  const h12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
  return `${p.hour < 12 ? '오전' : '오후'} ${toTimeValue({ ...p, hour: h12 }, format)}`;
}

/**
 * 사람이 입력한 글자를 값으로. `0930`, `930`, `9:30`, `09:30:15`, `오후 2:30`, `2:30 PM`을 받는다.
 * 형식에 초가 없으면 입력한 초는 버린다. 시각이 아니면 null.
 */
export function parseTimeInput(text: string, format: TimeFormat = 'HH:mm'): string | null {
  let t = text.trim().toUpperCase();
  let meridiem: 'am' | 'pm' | null = null;
  if (/^(오전|AM)|(오전|AM)$/.test(t)) meridiem = 'am';
  if (/^(오후|PM)|(오후|PM)$/.test(t)) meridiem = 'pm';
  t = t.replace(/오전|오후|AM|PM/g, '').trim();

  let parts: string[];
  if (/^\d+$/.test(t)) {
    // 숫자만: 3~4자리는 시분, 5~6자리는 시분초
    if (t.length < 3 || t.length > 6) return null;
    const s = t.length % 2 === 1 ? `0${t}` : t;
    parts = s.match(/\d{2}/g)!;
  } else {
    parts = t.split(/\s*[:.]\s*/);
    if (parts.length < 2 || parts.length > 3 || parts.some((p) => !/^\d{1,2}$/.test(p))) return null;
  }
  let hour = Number(parts[0]);
  const minute = Number(parts[1]);
  const second = Number(parts[2] ?? 0);
  if (minute > 59 || second > 59) return null;
  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (meridiem === 'pm' ? 12 : 0);
  }
  if (hour > 23) return null;
  return toTimeValue({ hour, minute, second: hasSeconds(format) ? second : 0 }, format);
}

/** 입력 중인 글자를 정리한다(24시간 표시일 때). 숫자만 치면 `:`를 넣는다(`0930` → `09:30`). */
export function formatTimeTyping(raw: string, format: TimeFormat = 'HH:mm'): string {
  const max = hasSeconds(format) ? 3 : 2;
  const cleaned = raw.replace(/[^\d:]/g, '').replace(/:+/g, ':');
  const parts = cleaned.split(':');
  if (parts.slice(0, -1).every((p) => p.length === 2)) {
    const digits = parts.join('').slice(0, max * 2);
    const out = digits.match(/\d{1,2}/g)?.join(':') ?? '';
    return cleaned.endsWith(':') && digits.length % 2 === 0 && digits.length > 0 && digits.length < max * 2 ? `${out}:` : out;
  }
  // "9:3"처럼 한 자리로 친 경우는 그대로 두고 자릿수만 제한한다.
  return parts
    .slice(0, max)
    .map((p) => p.slice(0, 2))
    .join(':');
}

export type TimeSegment = 'meridiem' | 'hour' | 'minute' | 'second';

/** 한 부분을 delta만큼 바꾼다. 범위를 넘으면 돌아간다(23시 → 0시). */
export function stepTime(p: TimeParts, segment: TimeSegment, delta: number): TimeParts {
  const wrap = (v: number, n: number) => ((v % n) + n) % n;
  switch (segment) {
    case 'meridiem':
      return { ...p, hour: wrap(p.hour + 12, 24) };
    case 'hour':
      return { ...p, hour: wrap(p.hour + delta, 24) };
    case 'minute':
      return { ...p, minute: wrap(p.minute + delta, 60) };
    case 'second':
      return { ...p, second: wrap(p.second + delta, 60) };
  }
}

/** 지금 시각(분 간격에 맞춰 내림) */
export function nowTime(minuteStep = 1): TimeParts {
  const d = new Date();
  return { hour: d.getHours(), minute: d.getMinutes() - (d.getMinutes() % minuteStep), second: d.getSeconds() };
}

/** 화면 글자에서 커서가 있는 부분 */
export function segmentAt(text: string, caret: number, use12Hours: boolean): TimeSegment {
  const firstDigit = text.search(/\d/);
  if (use12Hours && (firstDigit === -1 || caret < firstDigit)) return 'meridiem';
  const colons = text.slice(0, caret).split(':').length - 1;
  return (['hour', 'minute', 'second'] as const)[Math.min(colons, 2)] ?? 'hour';
}
