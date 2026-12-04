import { LineChart } from '@kbiz-ui/charts';

// 11월 한 달 일별 접속자(주말에 줄어든다)
const data = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const weekday = (day - 1) % 7; // 0 = 일요일(11월 1일)
  const weekend = weekday === 0 || weekday === 6;
  const base = 3_200 + i * 18 + Math.round(Math.sin(i * 1.7) * 140);
  return { date: `11/${day}`, visitors: weekend ? Math.round(base * 0.78) : base };
});

export default function Daily() {
  return (
    <div style={{ width: '100%' }}>
      <LineChart
        aria-label="최근 30일 일별 접속자"
        data={data}
        xKey="date"
        unit="명"
        categoryLabel="날짜"
        curve="smooth"
        includeZero={false}
        description="기준: 2026년 11월, 로그인한 사용자 수"
        series={[{ key: 'visitors', name: '접속자' }]}
      />
    </div>
  );
}
