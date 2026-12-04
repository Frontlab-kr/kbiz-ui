import { Progress, Tag, type TagColor } from '@kbiz-ui/react';

type Job = { name: string; owner: string; percent: number; state: 'running' | 'done' | 'failed' | 'waiting' };

const jobs: Job[] = [
  { name: '세금계산서 일괄 발행', owner: '재무팀 이서연', percent: 100, state: 'done' },
  { name: '거래처 원장 마감', owner: '재무팀 박지훈', percent: 64, state: 'running' },
  { name: '재고 실사 반영', owner: '물류팀 최유진', percent: 38, state: 'failed' },
  { name: '급여 명세서 메일 발송', owner: '인사팀 김민준', percent: 0, state: 'waiting' },
];

const stateTag: Record<Job['state'], { color: TagColor; text: string }> = {
  running: { color: 'primary', text: '진행 중' },
  done: { color: 'success', text: '완료' },
  failed: { color: 'error', text: '실패' },
  waiting: { color: 'default', text: '대기' },
};

/**
 * 여러 작업을 한 목록에 모아 보여 준다. 줄마다 작은 막대(size="small")를 쓰고,
 * 상태는 Tag 글자로 따로 보여 주므로 막대 오른쪽 글자는 퍼센트만 남긴다.
 */
export default function JobList() {
  return (
    <ul style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 520, margin: 0, padding: 0, listStyle: 'none' }}>
      {jobs.map((job) => (
        <li
          key={job.name}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 160px auto',
            alignItems: 'center',
            gap: 16,
            padding: '12px 16px',
            borderRadius: 'var(--kb-radius-lg)',
            background: 'var(--kb-color-bg-subtle)',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700 }}>{job.name}</div>
            <div style={{ color: 'var(--kb-color-text-secondary)', fontSize: 'var(--kb-font-size-sm)' }}>{job.owner}</div>
          </div>
          <Progress
            aria-label={`${job.name} 진행률`}
            percent={job.percent}
            size="small"
            status={job.state === 'failed' ? 'exception' : undefined}
            format={(p) => `${Math.round(p)}%`}
          />
          <Tag color={stateTag[job.state].color}>{stateTag[job.state].text}</Tag>
        </li>
      ))}
    </ul>
  );
}
