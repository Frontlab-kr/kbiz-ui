import { Steps } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <Steps
      direction="vertical"
      size="small"
      current={2}
      aria-label="출고 이력"
      items={[
        { title: '주문 접수', description: '2026.12.01 09:12' },
        { title: '출고 지시', description: '2026.12.01 14:30' },
        { title: '배송 중', description: '한빛물류 · 운송장 1234-5678' },
        { title: '배송 완료' },
      ]}
    />
  );
}
