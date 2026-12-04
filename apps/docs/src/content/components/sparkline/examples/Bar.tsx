import { Sparkline } from '@kbiz-ui/charts';

const days = [42, 38, 51, 47, 12, 9, 56];

export default function Bar() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span>일별 신규 거래처</span>
      <Sparkline aria-label="최근 7일 일별 신규 거래처" data={days} type="bar" width={84} height={24} valueFormat={(v) => `${v}곳`} />
      <strong style={{ fontVariantNumeric: 'tabular-nums' }}>56곳</strong>
    </div>
  );
}
