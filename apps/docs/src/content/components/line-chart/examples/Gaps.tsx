import { LineChart } from '@kbiz-ui/charts';

// 8월 둘째 주는 집계 서버 점검으로 값이 없다.
const data = [
  { week: '7월 4주', rate: 97.2 },
  { week: '7월 5주', rate: 96.8 },
  { week: '8월 1주', rate: 97.5 },
  { week: '8월 2주', rate: null },
  { week: '8월 3주', rate: 95.9 },
  { week: '8월 4주', rate: 96.4 },
  { week: '9월 1주', rate: 97.8 },
];

export default function Gaps() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <LineChart
        aria-label="주별 배송 정시율"
        data={data}
        xKey="week"
        height={220}
        includeZero={false}
        categoryLabel="주"
        valueFormat={(v) => `${v.toFixed(1)}%`}
        axisFormat={(v) => `${v}%`}
        series={[{ key: 'rate', name: '정시율' }]}
      />
    </div>
  );
}
