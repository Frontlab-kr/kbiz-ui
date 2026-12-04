import { Badge, IconButton } from '@kbiz-ui/react';

const Bell = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z M6.5 14h3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const Mail = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2" y="3.5" width="12" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** 버튼에 붙일 때는 개수를 버튼 이름에 넣고, 배지 자체는 읽지 않게 label=""로 둔다. */
export default function Attached() {
  const count = 7;
  const approvals = 128;
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <Badge count={count} label="">
        <IconButton label={`알림 ${count}건`} icon={Bell} />
      </Badge>
      <Badge count={approvals} label="">
        <IconButton label={`미결재 문서 ${approvals}건`} icon={Mail} />
      </Badge>
      <Badge dot>
        <IconButton label="메시지 (새 메시지 있음)" icon={Mail} />
      </Badge>
    </div>
  );
}
