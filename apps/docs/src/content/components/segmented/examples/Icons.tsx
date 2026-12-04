import { Segmented } from '@kbiz-ui/react';

const ListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <path d="M2 3.5h10M2 7h10M2 10.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const CardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="2" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export default function Icons() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '목록', icon: <ListIcon /> },
          { value: 'card', label: '카드', icon: <CardIcon /> },
        ]}
      />
      {/* 아이콘만 쓸 때는 선택지마다 aria-label을 준다 */}
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '', icon: <ListIcon />, 'aria-label': '목록 보기' },
          { value: 'card', label: '', icon: <CardIcon />, 'aria-label': '카드 보기' },
        ]}
      />
    </div>
  );
}
