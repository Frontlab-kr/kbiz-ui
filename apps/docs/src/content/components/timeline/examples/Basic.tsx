import { Timeline } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Timeline
      aria-label="주문 처리 이력"
      style={{ width: 320 }}
      items={[
        { children: '주문 접수' },
        { children: '결제 확인' },
        { children: '상품 준비 완료' },
        { children: '출고 완료 — CJ대한통운 6012-3456-7890' },
      ]}
    />
  );
}
