import { PieChart } from '@kbiz-ui/charts';

const data = [
  { status: '결제완료', count: 1_284 },
  { status: '배송준비', count: 642 },
  { status: '배송중', count: 518 },
  { status: '배송완료', count: 2_310 },
  { status: '취소·반품', count: 96 },
];

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <PieChart
        aria-label="이번 달 주문 상태 비율"
        data={data}
        nameKey="status"
        valueKey="count"
        unit="건"
        innerRadius={0.62}
        centerLabel="전체 주문"
        categoryLabel="주문 상태"
      />
    </div>
  );
}
