import { BarChart } from '@kbiz-ui/charts';

const data = [
  { month: '1월', sales: 182_000_000, cost: 121_000_000 },
  { month: '2월', sales: 165_000_000, cost: 118_000_000 },
  { month: '3월', sales: 214_000_000, cost: 132_000_000 },
  { month: '4월', sales: 198_000_000, cost: 127_000_000 },
  { month: '5월', sales: 236_000_000, cost: 141_000_000 },
  { month: '6월', sales: 251_000_000, cost: 150_000_000 },
];

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <BarChart
        aria-label="월별 매출·비용"
        data={data}
        xKey="month"
        unit="원"
        categoryLabel="월"
        series={[
          { key: 'sales', name: '매출' },
          { key: 'cost', name: '비용' },
        ]}
      />
    </div>
  );
}
