import { NumberInput, Slider, type SliderRangeValue } from '@kbiz-ui/react';
import { useState } from 'react';

const MIN = 0;
const MAX = 500; // 만원

export default function Range() {
  const [range, setRange] = useState<SliderRangeValue>([50, 200]);
  const [lo, hi] = range;
  // 입력 중에는 순서가 뒤집힐 수 있으니 슬라이더에는 정렬해서 넘긴다.
  const sorted: SliderRangeValue = lo <= hi ? [lo, hi] : [hi, lo];
  return (
    <div style={{ display: 'grid', gap: 12, width: 420 }}>
      <span id="price-label">판매가 범위 (만원)</span>
      <Slider
        range
        aria-labelledby="price-label"
        min={MIN}
        max={MAX}
        step={10}
        value={sorted}
        onChange={setRange}
        tooltip={{ formatter: (v) => `${v.toLocaleString('ko-KR')}만원` }}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <NumberInput
          aria-label="최소 판매가(만원)"
          min={MIN}
          max={MAX}
          value={lo}
          onChange={(v) => setRange([v ?? MIN, hi])}
          style={{ width: 120 }}
        />
        <span aria-hidden="true">~</span>
        <NumberInput
          aria-label="최대 판매가(만원)"
          min={MIN}
          max={MAX}
          value={hi}
          onChange={(v) => setRange([lo, v ?? MAX])}
          style={{ width: 120 }}
        />
        <span>만원</span>
      </div>
    </div>
  );
}
