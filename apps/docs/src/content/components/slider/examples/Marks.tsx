import { Slider } from '@kbiz-ui/react';

const marks = { 0: '0%', 25: '25%', 50: '50%', 75: '75%', 100: '100%' };

export default function Marks() {
  return (
    <div style={{ display: 'grid', gap: 24, width: 420 }}>
      <div style={{ display: 'grid', gap: 8 }}>
        <span id="progress-label">과제 진척률</span>
        <Slider aria-labelledby="progress-label" step={5} defaultValue={60} marks={marks} tooltip={{ formatter: (v) => `${v}%` }} />
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <span id="stock-label">재고 경고 구간(일)</span>
        {/* step을 눈금 간격과 같게 두면 눈금에만 멈춘다 */}
        <Slider
          range
          aria-labelledby="stock-label"
          min={0}
          max={28}
          step={7}
          defaultValue={[7, 21]}
          marks={{ 0: '오늘', 7: '1주', 14: '2주', 21: '3주', 28: '4주' }}
          tooltip={{ formatter: (v) => `${v}일` }}
        />
      </div>
    </div>
  );
}
