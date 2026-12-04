import { Sparkline } from '@kbiz-ui/charts';
import { Card } from '@kbiz-ui/react';

const cards = [
  { title: '오늘 주문', value: '1,284건', diff: '+12.4%', up: true, data: [962, 1_040, 988, 1_120, 1_075, 1_142, 1_284], unit: '건' },
  { title: '오늘 매출', value: '3,842만 원', diff: '+5.1%', up: true, data: [3_210, 3_480, 3_390, 3_655, 3_402, 3_655, 3_842], unit: '만 원' },
  { title: '취소 요청', value: '27건', diff: '-8.0%', up: false, data: [34, 31, 38, 29, 33, 29, 27], unit: '건' },
];

export default function Basic() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, width: '100%' }}>
      {cards.map((c) => (
        <Card key={c.title} title={c.title} size="small" headingLevel={3}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 8 }}>
            <strong style={{ fontSize: 20, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{c.value}</strong>
            <span style={{ color: c.up ? 'var(--kb-color-success)' : 'var(--kb-color-text-secondary)', fontSize: 12 }}>전일 대비 {c.diff}</span>
          </div>
          <div style={{ marginTop: 8 }}>
            <Sparkline aria-label={`${c.title} 최근 7일`} data={c.data} valueFormat={(v) => `${v.toLocaleString('ko-KR')}${c.unit}`} />
          </div>
        </Card>
      ))}
    </div>
  );
}
