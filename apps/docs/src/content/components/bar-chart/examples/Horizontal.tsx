import { BarChart } from '@kbiz-ui/charts';

const data = [
  { dept: '영업1팀', count: 128 },
  { dept: '영업2팀', count: 104 },
  { dept: '고객지원팀', count: 96 },
  { dept: '물류운영팀', count: 71 },
  { dept: '경영기획팀', count: 38 },
];

export default function Horizontal() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <BarChart
        aria-label="부서별 처리 건수"
        data={data}
        xKey="dept"
        horizontal
        showValues
        height={220}
        unit="건"
        categoryLabel="부서"
        series={[{ key: 'count', name: '처리 건수' }]}
      />
    </div>
  );
}
