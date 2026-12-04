import { ComboChart, formatPercent } from '@kbiz-ui/charts';

const data = [
  { month: '1월', sales: 182_000_000, yoy: 4.2 },
  { month: '2월', sales: 165_000_000, yoy: -3.5 },
  { month: '3월', sales: 214_000_000, yoy: 8.1 },
  { month: '4월', sales: 198_000_000, yoy: 2.6 },
  { month: '5월', sales: 236_000_000, yoy: 11.4 },
  { month: '6월', sales: 251_000_000, yoy: 9.8 },
  { month: '7월', sales: 229_000_000, yoy: -1.2 },
  { month: '8월', sales: 244_000_000, yoy: 5.3 },
];

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <ComboChart
        aria-label="월 매출과 전년 대비 증감률"
        data={data}
        xKey="month"
        unit="원"
        categoryLabel="월"
        rightAxisFormat={(v) => formatPercent(v, 0)}
        series={[
          { key: 'sales', name: '매출', type: 'bar' },
          { key: 'yoy', name: '전년 대비', type: 'line', axis: 'right', format: (v) => formatPercent(v) },
        ]}
      />
    </div>
  );
}
