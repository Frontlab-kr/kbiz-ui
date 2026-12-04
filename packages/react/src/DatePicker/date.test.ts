import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  addYears,
  caretAfterDateFormat,
  clampDate,
  dayLabel,
  describeDate,
  formatDate,
  formatDateTyping,
  monthMatrix,
  parseDateInput,
  parseISO,
} from './date';

describe('parseISO · formatDate', () => {
  it('없는 날짜는 거른다', () => {
    expect(parseISO('2026-02-29')).toBeNull();
    expect(parseISO('2028-02-29')).toEqual({ year: 2028, month: 2, day: 29 });
    expect(parseISO('2026-13-01')).toBeNull();
    expect(parseISO('')).toBeNull();
  });

  it('표시 형식을 바꾼다', () => {
    expect(formatDate('2026-12-04')).toBe('2026.12.04');
    expect(formatDate('2026-12-04', 'YYYY-MM-DD')).toBe('2026-12-04');
    expect(formatDate(null)).toBe('');
  });
});

describe('parseDateInput', () => {
  it('여러 입력 방식을 받는다', () => {
    expect(parseDateInput('20261204')).toBe('2026-12-04');
    expect(parseDateInput('2026.12.04')).toBe('2026-12-04');
    expect(parseDateInput('2026-12-4')).toBe('2026-12-04');
    expect(parseDateInput('2026/1/5')).toBe('2026-01-05');
    expect(parseDateInput(' 2026. 12. 4. ')).toBe('2026-12-04');
  });

  it('날짜가 아니면 null', () => {
    expect(parseDateInput('2026.02.30')).toBeNull();
    expect(parseDateInput('2026.12')).toBeNull();
    expect(parseDateInput('abc')).toBeNull();
  });
});

describe('formatDateTyping', () => {
  it('숫자만 치면 구분자를 넣는다', () => {
    expect(formatDateTyping('2026')).toBe('2026');
    expect(formatDateTyping('20261')).toBe('2026.1');
    expect(formatDateTyping('202612')).toBe('2026.12');
    expect(formatDateTyping('20261204')).toBe('2026.12.04');
    expect(formatDateTyping('2026120499')).toBe('2026.12.04');
    expect(formatDateTyping('20261204', 'YYYY-MM-DD')).toBe('2026-12-04');
  });

  it('직접 친 구분자를 표시 형식으로 맞춘다', () => {
    expect(formatDateTyping('2026-12-04')).toBe('2026.12.04');
    expect(formatDateTyping('2026.')).toBe('2026.');
    expect(formatDateTyping('2026.12.')).toBe('2026.12.');
  });

  it('한 자리로 친 월·일은 그대로 둔다', () => {
    expect(formatDateTyping('2026.1.5')).toBe('2026.1.5');
    expect(formatDateTyping('2026.1.')).toBe('2026.1.');
  });

  it('숫자가 아닌 글자는 버린다', () => {
    expect(formatDateTyping('2026년12월')).toBe('2026.12');
  });
});

describe('caretAfterDateFormat', () => {
  it('구분자가 늘어나도 같은 숫자 뒤에 둔다', () => {
    expect(caretAfterDateFormat('20261', '2026.1')).toBe(6);
    expect(caretAfterDateFormat('2026', '2026.12')).toBe(4);
    expect(caretAfterDateFormat('', '2026.12')).toBe(0);
  });
});

describe('날짜 계산', () => {
  it('일·월·년을 더한다', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2026-12-04', -3)).toBe('2026-09-04');
    expect(addMonths('2026-01-15', -1)).toBe('2025-12-15');
    expect(addYears('2028-02-29', 1)).toBe('2029-02-28');
  });

  it('범위로 제한한다', () => {
    expect(clampDate('2026-01-01', '2026-02-01')).toBe('2026-02-01');
    expect(clampDate('2026-12-31', undefined, '2026-12-25')).toBe('2026-12-25');
  });

  it('요일을 포함한 문장', () => {
    expect(describeDate('2026-12-04')).toBe('2026년 12월 4일 금요일');
    expect(dayLabel('2026-12-25', '성탄절')).toBe('25일 2026년 12월 금요일 성탄절');
  });

  it('달력은 일요일부터 6주', () => {
    const weeks = monthMatrix(2026, 12);
    expect(weeks).toHaveLength(6);
    expect(weeks[0]![0]).toBe('2026-11-29');
    expect(weeks[0]![2]).toBe('2026-12-01');
  });
});
