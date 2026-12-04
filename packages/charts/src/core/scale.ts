const clean = (v: number) => Number(v.toPrecision(12));

/**
 * 보기 좋은 눈금. 1·2·5 단위로 끊고 범위를 눈금에 맞춰 넓힌다.
 * @param count 대략의 눈금 칸 수
 */
export function niceTicks(min: number, max: number, count = 5): { min: number; max: number; ticks: number[] } {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return { min: 0, max: 1, ticks: [0, 1] };
  if (min === max) {
    if (max === 0) max = 1;
    else if (max > 0) min = 0;
    else max = 0;
  }
  const raw = (max - min) / Math.max(1, count);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const err = raw / mag;
  const step = (err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1) * mag;
  const lo = clean(Math.floor(min / step) * step);
  const hi = clean(Math.ceil(max / step) * step);
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(clean(v));
  return { min: lo, max: hi, ticks };
}

/** 값 → 화면 좌표 선형 변환 */
export function linear(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const k = d1 === d0 ? 0 : (r1 - r0) / (d1 - d0);
  return (v: number) => r0 + (v - d0) * k;
}

const NICE = [1, 2, 2.5, 5, 10];

/**
 * 눈금 칸 수를 정확히 `count`로 맞춘 보기 좋은 눈금. 오른쪽 축이 왼쪽 축의 가로 눈금선에 맞도록 쓴다.
 * 0을 지나는 범위면 0이 눈금에 오게 한다.
 */
export function alignedTicks(min: number, max: number, count: number): { min: number; max: number; ticks: number[] } {
  if (!Number.isFinite(min) || !Number.isFinite(max) || count < 1) return niceTicks(min, max, count);
  if (min === max) {
    if (max === 0) max = 1;
    else if (max > 0) min = 0;
    else max = 0;
  }
  let mag = 10 ** Math.floor(Math.log10((max - min) / count));
  for (let guard = 0; guard < 40; guard++) {
    for (const k of NICE) {
      const step = clean(k * mag);
      const lo = clean(Math.floor(min / step) * step);
      const hi = clean(lo + step * count);
      if (hi >= max - step * 1e-9) {
        return { min: lo, max: hi, ticks: Array.from({ length: count + 1 }, (_, i) => clean(lo + step * i)) };
      }
    }
    mag *= 10;
  }
  return niceTicks(min, max, count);
}
