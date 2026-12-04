import { describe, expect, it } from 'vitest';
import { caretAfterFormat, clamp, formatTyping, formatValue, parseNumber, roundTo } from './format';

const money = { precision: 0, allowNegative: false, useGrouping: true };
const rate = { precision: 2, allowNegative: true, useGrouping: true };

describe('formatTyping', () => {
  it('천 단위 콤마를 넣는다', () => {
    expect(formatTyping('1234567', money)).toBe('1,234,567');
    expect(formatTyping('1,234,5678', money)).toBe('12,345,678');
  });

  it('숫자 외 글자를 버린다 (붙여넣기 대응)', () => {
    expect(formatTyping('₩1,000원', money)).toBe('1,000');
    expect(formatTyping(' 12 345 ', money)).toBe('12,345');
  });

  it('앞자리 0을 지운다', () => {
    expect(formatTyping('000123', money)).toBe('123');
    expect(formatTyping('0', money)).toBe('0');
  });

  it('precision 0이면 소수점을 받지 않는다', () => {
    expect(formatTyping('12.5', money)).toBe('125');
  });

  it('소수 자릿수를 제한하고 입력 중 상태를 유지한다', () => {
    expect(formatTyping('1234.', rate)).toBe('1,234.');
    expect(formatTyping('1234.567', rate)).toBe('1,234.56');
    expect(formatTyping('.5', rate)).toBe('0.5');
    expect(formatTyping('1.2.3', rate)).toBe('1.23');
  });

  it('음수는 허용할 때만 받는다', () => {
    expect(formatTyping('-1234', rate)).toBe('-1,234');
    expect(formatTyping('-', rate)).toBe('-');
    expect(formatTyping('-1234', money)).toBe('1,234');
  });

  it('정수부는 15자리까지만 받는다', () => {
    expect(formatTyping('12345678901234567', money)).toBe('123,456,789,012,345');
  });

  it('콤마를 끌 수 있다', () => {
    expect(formatTyping('1234567', { ...money, useGrouping: false })).toBe('1234567');
  });
});

describe('parseNumber · formatValue', () => {
  it('화면 문자열을 숫자로 바꾼다', () => {
    expect(parseNumber('1,234,567')).toBe(1234567);
    expect(parseNumber('-1,234.5')).toBe(-1234.5);
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('-')).toBeNull();
    expect(parseNumber('12.')).toBe(12);
  });

  it('숫자를 자릿수에 맞춰 표시한다', () => {
    expect(formatValue(1234567, money)).toBe('1,234,567');
    expect(formatValue(1234.5, rate)).toBe('1,234.50');
    expect(formatValue(-0.001, rate)).toBe('0.00');
    expect(formatValue(null, money)).toBe('');
  });

  it('반올림과 범위 제한', () => {
    expect(roundTo(1.005, 2)).toBeCloseTo(1.0, 2);
    expect(roundTo(2.345, 1)).toBe(2.3);
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-1, 0)).toBe(0);
  });
});

describe('caretAfterFormat', () => {
  it('콤마가 늘어나도 커서가 같은 숫자 뒤에 있다', () => {
    // "123|4" 를 입력 → "1,234" 에서 커서는 "1,23|4" 가 아니라 3 뒤
    expect(caretAfterFormat('123', '1,234')).toBe(4);
    expect(caretAfterFormat('1234', '1,234')).toBe(5);
    expect(caretAfterFormat('', '1,234')).toBe(0);
  });
});
