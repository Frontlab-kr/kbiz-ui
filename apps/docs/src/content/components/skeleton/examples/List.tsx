import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const notices = [
  { title: '12월 마감 일정 안내', date: '2026.12.04', writer: '재무팀' },
  { title: '연말정산 서류 제출 기한', date: '2026.12.02', writer: '인사팀' },
  { title: '그룹웨어 점검(12/13 22시~24시)', date: '2026.11.30', writer: '정보전략팀' },
  { title: '법인카드 사용 기준 변경', date: '2026.11.27', writer: '재무팀' },
];

/**
 * 목록 자리표시. 목록 전체를 Skeleton 하나로 잡아 "불러오는 중"이 한 번만 읽히게 한다.
 * 제목 막대 없이(title={false}) 줄 수를 실제 목록 건수와 비슷하게 맞추면 다 불러온 뒤에도 화면이 덜 튄다.
 */
export default function List() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong>공지사항</strong>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <Skeleton loading={loading} title={false} rows={notices.length}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {notices.map((n) => (
            <li
              key={n.title}
              style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--kb-color-border-subtle)' }}
            >
              <span>{n.title}</span>
              <span style={{ color: 'var(--kb-color-text-secondary)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                {n.writer} · {n.date}
              </span>
            </li>
          ))}
        </ul>
      </Skeleton>
    </div>
  );
}
