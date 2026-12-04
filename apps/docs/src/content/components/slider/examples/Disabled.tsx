import { Slider } from '@kbiz-ui/react';

export default function Disabled() {
  return (
    <div style={{ display: 'grid', gap: 16, width: 360 }}>
      <Slider aria-label="결재 한도 비율(잠김)" disabled defaultValue={70} marks={{ 0: '0%', 100: '100%' }} />
      <Slider range aria-label="근무 시간대(잠김)" disabled min={0} max={24} defaultValue={[9, 18]} tooltip={{ formatter: (v) => `${v}시` }} />
    </div>
  );
}
