import { AreaChart } from '@kbiz-ui/charts';

const data = [
  { month: '1월', members: 12_480 },
  { month: '2월', members: 13_920 },
  { month: '3월', members: 15_610 },
  { month: '4월', members: 17_050 },
  { month: '5월', members: 19_340 },
  { month: '6월', members: 21_870 },
  { month: '7월', members: 23_120 },
  { month: '8월', members: 24_960 },
  { month: '9월', members: 27_310 },
  { month: '10월', members: 29_840 },
  { month: '11월', members: 32_050 },
  { month: '12월', members: 34_720 },
];

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <AreaChart
        aria-label="월별 누적 가입자"
        data={data}
        xKey="month"
        unit="명"
        categoryLabel="월"
        description="기준: 각 월 말일, 탈퇴 회원 제외"
        series={[{ key: 'members', name: '누적 가입자' }]}
      />
    </div>
  );
}
