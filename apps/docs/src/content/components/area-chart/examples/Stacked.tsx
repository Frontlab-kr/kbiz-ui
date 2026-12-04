import { AreaChart } from '@kbiz-ui/charts';

const data = [
  { month: '7월', online: 412_000_000, store: 268_000_000, partner: 95_000_000 },
  { month: '8월', online: 438_000_000, store: 254_000_000, partner: 102_000_000 },
  { month: '9월', online: 471_000_000, store: 261_000_000, partner: 118_000_000 },
  { month: '10월', online: 502_000_000, store: 249_000_000, partner: 126_000_000 },
  { month: '11월', online: 556_000_000, store: 272_000_000, partner: 131_000_000 },
  { month: '12월', online: 618_000_000, store: 301_000_000, partner: 144_000_000 },
];

export default function Stacked() {
  return (
    <div style={{ width: '100%' }}>
      <AreaChart
        aria-label="채널별 월 매출"
        data={data}
        xKey="month"
        unit="원"
        categoryLabel="월"
        stacked
        curve="smooth"
        series={[
          { key: 'online', name: '온라인' },
          { key: 'store', name: '매장' },
          { key: 'partner', name: '제휴사' },
        ]}
      />
    </div>
  );
}
