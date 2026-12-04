import { PieChart } from '@kbiz-ui/charts';

const data = [
  { method: '신용카드', amount: 182_400_000 },
  { method: '간편결제', amount: 96_300_000 },
  { method: '계좌이체', amount: 41_800_000 },
  { method: '가상계좌', amount: 12_600_000 },
  { method: '휴대폰', amount: 6_900_000 },
  { method: '포인트', amount: 2_100_000 },
];

export default function Pie() {
  return (
    <div style={{ width: '100%' }}>
      <PieChart
        aria-label="결제수단별 결제 금액 비율"
        data={data}
        nameKey="method"
        valueKey="amount"
        unit="원"
        sort
        categoryLabel="결제수단"
        description="기준: 2026.11.01 ~ 2026.11.30, 승인 금액"
      />
    </div>
  );
}
