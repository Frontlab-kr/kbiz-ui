import { describe, expect, it } from 'vitest';
import { alignedTicks, linear, niceTicks } from './scale';

describe('niceTicks', () => {
  it('1·2·5 단위로 끊고 범위를 눈금에 맞춰 넓힌다', () => {
    expect(niceTicks(0, 93, 5)).toEqual({ min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100] });
    expect(niceTicks(0, 251_000_000, 5).ticks).toEqual([0, 50_000_000, 100_000_000, 150_000_000, 200_000_000, 250_000_000, 300_000_000]);
  });

  it('경계값 9,999 / 10,000 / 1억', () => {
    expect(niceTicks(0, 9_999, 5).max).toBe(10_000);
    expect(niceTicks(0, 10_000, 5)).toEqual({ min: 0, max: 10_000, ticks: [0, 2_000, 4_000, 6_000, 8_000, 10_000] });
    expect(niceTicks(0, 1e8, 5).ticks).toEqual([0, 2e7, 4e7, 6e7, 8e7, 1e8]);
  });

  it('음수 범위', () => {
    const t = niceTicks(-37, 52, 5);
    expect(t.min).toBe(-40);
    expect(t.max).toBe(60);
    expect(t.ticks).toContain(0);
  });

  it('소수 눈금에 부동소수 찌꺼기가 없다', () => {
    const t = niceTicks(0, 0.3, 5);
    expect(t.ticks).toEqual([0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
    expect(niceTicks(0.1, 0.7, 3).ticks).toEqual([0, 0.2, 0.4, 0.6, 0.8]);
  });

  it('값이 하나뿐이거나 0뿐일 때', () => {
    expect(niceTicks(0, 0)).toMatchObject({ min: 0, max: 1 });
    expect(niceTicks(50, 50).min).toBe(0);
    expect(niceTicks(-50, -50).max).toBe(0);
  });

  it('유한하지 않은 값은 0~1', () => {
    expect(niceTicks(Infinity, -Infinity)).toEqual({ min: 0, max: 1, ticks: [0, 1] });
    expect(niceTicks(Number.NaN, 5)).toEqual({ min: 0, max: 1, ticks: [0, 1] });
  });
});

describe('linear', () => {
  it('값을 화면 좌표로 옮기고 뒤집힌 범위도 다룬다', () => {
    const y = linear([0, 100], [200, 0]);
    expect(y(0)).toBe(200);
    expect(y(50)).toBe(100);
    expect(y(100)).toBe(0);
  });

  it('정의역 폭이 0이면 시작 좌표', () => {
    expect(linear([5, 5], [0, 10])(5)).toBe(0);
  });
});

describe('alignedTicks', () => {
  it('칸 수를 정확히 맞춘다', () => {
    for (const count of [2, 3, 4, 5, 6]) {
      const t = alignedTicks(-3.5, 11.4, count);
      expect(t.ticks).toHaveLength(count + 1);
      expect(t.min).toBeLessThanOrEqual(-3.5);
      expect(t.max).toBeGreaterThanOrEqual(11.4);
    }
  });

  it('0을 지나는 범위면 0이 눈금에 온다', () => {
    expect(alignedTicks(-9.3, 29.7, 6).ticks).toContain(0);
    expect(alignedTicks(-3.5, 11.4, 5).ticks).toEqual([-5, 0, 5, 10, 15, 20]);
  });

  it('0만 있거나 같은 값이어도 동작한다', () => {
    expect(alignedTicks(0, 0, 4).ticks).toHaveLength(5);
    expect(alignedTicks(7, 7, 4).ticks).toHaveLength(5);
  });
});
