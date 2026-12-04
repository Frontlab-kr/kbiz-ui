type Pt = [number, number];

/**
 * 점들을 잇는 SVG 경로. 빈 값(null)에서 끊는다.
 * `smooth`는 단조 3차 보간(Fritsch–Carlson)이라 값이 없는 곳으로 튀어 오르지 않는다.
 */
export function linePath(points: Array<Pt | null>, curve: 'linear' | 'smooth' = 'linear'): string {
  const out: string[] = [];
  let seg: Pt[] = [];
  const flush = () => {
    if (seg.length) out.push(curve === 'smooth' && seg.length > 2 ? monotone(seg) : `M${seg.map((p) => `${p[0]},${p[1]}`).join('L')}`);
    seg = [];
  };
  for (const p of points) {
    if (p) seg.push(p);
    else flush();
  }
  flush();
  return out.join('');
}

function monotone(p: Pt[]): string {
  const n = p.length;
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = p[i + 1]![0] - p[i]![0];
    slope[i] = dx[i] === 0 ? 0 : (p[i + 1]![1] - p[i]![1]) / dx[i]!;
  }
  const m: number[] = [slope[0]!];
  for (let i = 1; i < n - 1; i++) m[i] = slope[i - 1]! * slope[i]! <= 0 ? 0 : (slope[i - 1]! + slope[i]!) / 2;
  m[n - 1] = slope[n - 2]!;
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i]! / slope[i]!;
    const b = m[i + 1]! / slope[i]!;
    const h = a * a + b * b;
    if (h > 9) {
      const t = 3 / Math.sqrt(h);
      m[i] = t * a * slope[i]!;
      m[i + 1] = t * b * slope[i]!;
    }
  }
  let d = `M${p[0]![0]},${p[0]![1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i]! / 3;
    d += `C${p[i]![0] + h},${p[i]![1] + m[i]! * h} ${p[i + 1]![0] - h},${p[i + 1]![1] - m[i + 1]! * h} ${p[i + 1]![0]},${p[i + 1]![1]}`;
  }
  return d;
}
