import { LineChart } from '@kbiz-ui/charts';

const thisYear = [412, 398, 455, 470, 502, 488, 531, 560, 547, 590, 612, 640];
const lastYear = [380, 371, 402, 415, 433, 429, 451, 470, 462, 488, 503, 521];
const data = thisYear.map((v, i) => ({ month: `${i + 1}월`, thisYear: v, lastYear: lastYear[i]! }));

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <LineChart
        aria-label="월별 신규 계약 건수(올해·작년)"
        data={data}
        xKey="month"
        unit="건"
        categoryLabel="월"
        series={[
          { key: 'thisYear', name: '2026년' },
          { key: 'lastYear', name: '2025년' },
        ]}
      />
    </div>
  );
}
