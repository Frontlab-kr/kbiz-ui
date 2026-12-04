import { BarChart } from '@kbiz-ui/charts';

const data = [
  { quarter: '1분기', online: 1_240, store: 860, phone: 310 },
  { quarter: '2분기', online: 1_420, store: 790, phone: 280 },
  { quarter: '3분기', online: 1_610, store: 820, phone: 240 },
  { quarter: '4분기', online: 1_880, store: 910, phone: 220 },
];

export default function Stacked() {
  return (
    <div style={{ width: '100%' }}>
      <BarChart
        aria-label="분기별 주문 경로"
        data={data}
        xKey="quarter"
        unit="건"
        stacked
        showValues
        series={[
          { key: 'online', name: '온라인' },
          { key: 'store', name: '매장' },
          { key: 'phone', name: '전화' },
        ]}
      />
    </div>
  );
}
