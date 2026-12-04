import { Timeline } from '@kbiz-ui/react';

export default function Label() {
  return (
    <Timeline
      aria-label="배송 추적"
      style={{ width: '100%', maxWidth: 520 }}
      items={[
        { label: '2026.12.03 14:21', children: '집하 — 서울 송파 집배점' },
        { label: '2026.12.03 22:48', children: '간선 상차 — 옥천 허브' },
        { label: '2026.12.04 06:10', children: '간선 하차 — 대전 유성 터미널' },
        {
          label: '2026.12.04 09:35',
          children: '배송 출발 — 담당 기사 박서준(010-****-1234)',
        },
        {
          label: '2026.12.04 15:02',
          children: '배송 완료 — 문 앞 보관',
          color: 'success',
          statusText: '완료',
        },
      ]}
    />
  );
}
