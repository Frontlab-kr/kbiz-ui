import { describe, expect, it } from 'vitest';
import { compactAxis, formatCompact, formatNumber, formatPercent } from './format';

describe('formatNumber', () => {
  it('콤마를 넣고 소수는 둘째 자리까지', () => {
    expect(formatNumber(12_500_000)).toBe('12,500,000');
    expect(formatNumber(0)).toBe('0');
    expect(formatNumber(-1234.5678)).toBe('-1,234.57');
  });
});

describe('formatCompact', () => {
  it('만 아래는 콤마 숫자', () => {
    expect(formatCompact(9_999)).toBe('9,999');
    expect(formatCompact(0)).toBe('0');
    expect(formatCompact(12.34)).toBe('12.34');
  });

  it('만·억·조 경계', () => {
    expect(formatCompact(10_000)).toBe('1만');
    expect(formatCompact(12_500_000)).toBe('1,250만');
    expect(formatCompact(100_000_000)).toBe('1억');
    expect(formatCompact(340_000_000)).toBe('3.4억');
    expect(formatCompact(1e12)).toBe('1조');
  });

  it('반올림해 10,000이 되면 한 단위 올린다', () => {
    expect(formatCompact(99_999_999)).toBe('1억');
    expect(formatCompact(999_999_999_999)).toBe('1조');
    expect(formatCompact(-99_999_999)).toBe('-1억');
  });

  it('음수도 같은 단위로', () => {
    expect(formatCompact(-12_500_000)).toBe('-1,250만');
    expect(formatCompact(-250_000_000)).toBe('-2.5억');
    expect(formatCompact(-9_999)).toBe('-9,999');
  });
});

describe('compactAxis', () => {
  it('가장 큰 값의 단위로 모든 눈금을 맞춘다', () => {
    const f = compactAxis(100_000_000);
    expect(f(0)).toBe('0');
    expect(f(50_000_000)).toBe('0.5억');
    expect(f(100_000_000)).toBe('1억');
    expect(f(-50_000_000)).toBe('-0.5억');
  });

  it('만 아래면 콤마 숫자, 경계 10,000부터 만 단위', () => {
    expect(compactAxis(9_999)(5_000)).toBe('5,000');
    expect(compactAxis(10_000)(5_000)).toBe('0.5만');
    expect(compactAxis(1)(0.25)).toBe('0.25');
  });
});

describe('formatPercent', () => {
  it('백분율 숫자에 %를 붙인다', () => {
    expect(formatPercent(12.34)).toBe('12.3%');
    expect(formatPercent(-3)).toBe('-3%');
    expect(formatPercent(12.345, 2)).toBe('12.35%');
  });
});
