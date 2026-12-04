import { Timeline } from '@kbiz-ui/react';

export default function Pending() {
  return (
    <Timeline
      aria-label="구매 요청 처리 이력"
      style={{ width: '100%', maxWidth: 520 }}
      pending="구매팀 발주 처리 중"
      items={[
        { label: '2026.12.04 10:00', children: '구매 요청 등록 — 노트북 3대' },
        {
          label: '2026.12.04 11:20',
          children: '팀장 승인',
          color: 'success',
          statusText: '승인',
        },
        {
          label: '2026.12.04 15:45',
          children: '예산 확인 완료 — 2026년 IT 장비 예산',
        },
      ]}
    />
  );
}
