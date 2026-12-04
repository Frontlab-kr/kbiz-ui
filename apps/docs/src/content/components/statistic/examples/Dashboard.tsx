import { Card, Statistic } from '@kbiz-ui/react';

const kpis = [
  {
    title: '오늘 주문',
    value: 1284,
    suffix: '건',
    trend: { value: 12.5, label: '전일 대비' },
  },
  {
    title: '오늘 매출',
    value: 38452000,
    suffix: '원',
    trend: { value: 8.2, label: '전일 대비' },
  },
  {
    title: '미처리 문의',
    value: 23,
    suffix: '건',
    trend: { value: 4, label: '전일 대비', suffix: '건' },
    inverse: true,
  },
  {
    title: '반품률',
    value: 2.3,
    precision: 1,
    suffix: '%',
    trend: { value: -0.4, label: '전월 대비', suffix: '%p' },
    inverse: true,
  },
];

export default function Dashboard() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 12,
        width: '100%',
        padding: 16,
        borderRadius: 16,
        background: 'var(--kb-color-bg-page)',
      }}
    >
      {kpis.map(({ inverse, ...kpi }) => (
        <Card key={kpi.title} bordered={false} size="small">
          <Statistic {...kpi} trendColor={inverse ? 'inverse' : 'normal'} />
        </Card>
      ))}
    </div>
  );
}
