import { describe, expect, it } from 'vitest';
import { addMonthValue, clampMonth, formatMonth, formatMonthTyping, parseMonth, parseMonthInput } from './month';

describe('month', () => {
  it('값을 읽고 표시 형식으로 바꾼다', () => {
    expect(parseMonth('2026-12')).toEqual({ year: 2026, month: 12 });
    expect(parseMonth('2026-13')).toBeNull();
    expect(formatMonth('2026-01')).toBe('2026.01');
    expect(formatMonth('2026-01', 'YYYY-MM')).toBe('2026-01');
    expect(formatMonth('잘못')).toBe('');
  });

  it('입력한 글자를 값으로', () => {
    expect(parseMonthInput('202612')).toBe('2026-12');
    expect(parseMonthInput('2026.1')).toBe('2026-01');
    expect(parseMonthInput('2026/03')).toBe('2026-03');
    expect(parseMonthInput('202613')).toBeNull();
    expect(parseMonthInput('2026')).toBeNull();
  });

  it('입력 중 구분자를 넣는다', () => {
    expect(formatMonthTyping('2026')).toBe('2026');
    expect(formatMonthTyping('20261')).toBe('2026.1');
    expect(formatMonthTyping('202612')).toBe('2026.12');
    expect(formatMonthTyping('2026121')).toBe('2026.12');
    expect(formatMonthTyping('2026-12', 'YYYY.MM')).toBe('2026.12');
    expect(formatMonthTyping('2026.', 'YYYY-MM')).toBe('2026-');
  });

  it('월 더하기·범위', () => {
    expect(addMonthValue('2026-12', 1)).toBe('2027-01');
    expect(addMonthValue('2026-01', -1)).toBe('2025-12');
    expect(addMonthValue('2026-05', -12)).toBe('2025-05');
    expect(clampMonth('2026-01', '2026-03')).toBe('2026-03');
    expect(clampMonth('2026-12', undefined, '2026-06')).toBe('2026-06');
  });
});
