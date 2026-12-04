import { Slider } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [rate, setRate] = useState(10);
  return (
    <div style={{ display: 'grid', gap: 8, width: 360 }}>
      <span id="discount-label">기본 할인율</span>
      <Slider aria-labelledby="discount-label" max={50} value={rate} onChange={setRate} tooltip={{ formatter: (v) => `${v}%` }} />
      <p style={{ margin: 0 }}>
        값: <code>{rate}%</code>
      </p>
    </div>
  );
}
