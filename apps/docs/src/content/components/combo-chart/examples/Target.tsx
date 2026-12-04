import { ComboChart } from '@kbiz-ui/charts';

const data = [
  { team: '1분기', actual: 1_120, target: 1_000 },
  { team: '2분기', actual: 980, target: 1_100 },
  { team: '3분기', actual: 1_260, target: 1_200 },
  { team: '4분기', actual: 1_190, target: 1_300 },
];

export default function Target() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ComboChart
        aria-label="분기별 목표 대비 처리 건수"
        data={data}
        xKey="team"
        unit="건"
        height={240}
        categoryLabel="분기"
        series={[
          { key: 'actual', name: '실적', type: 'bar' },
          { key: 'target', name: '목표', type: 'line' },
        ]}
      />
    </div>
  );
}
