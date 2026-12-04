import { PieChart } from '@kbiz-ui/charts';

const data = [
  { channel: '온라인몰', count: 3_120 },
  { channel: '오프라인 매장', count: 1_460 },
  { channel: '전화 주문', count: 410 },
];

export default function Compact() {
  return (
    <div style={{ width: 280 }}>
      <PieChart
        aria-label="주문 경로 비율"
        data={data}
        nameKey="channel"
        valueKey="count"
        unit="건"
        height={180}
        innerRadius={0.6}
        legendPosition="bottom"
        centerLabel="전체 주문"
        onItemClick={(d) => alert(`${d.channel} 주문 목록으로 이동`)}
      />
    </div>
  );
}
