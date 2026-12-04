import { Avatar } from '@kbiz-ui/react';

const rows = [
  { no: 'PO-2026-1201', title: '사무용 모니터 구매', owner: '김민준', team: '총무팀', date: '2026.12.01' },
  { no: 'PO-2026-1202', title: '법인카드 한도 상향', owner: '이서연', team: '재무팀', date: '2026.12.02' },
  { no: 'PO-2026-1203', title: '협력사 보안 점검', owner: '박지훈', team: '정보보안팀', date: '2026.12.03' },
];

export default function WithName() {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr style={{ background: 'var(--kb-color-bg-subtle)', textAlign: 'left' }}>
          <th scope="col" style={{ padding: '8px 12px' }}>문서번호</th>
          <th scope="col" style={{ padding: '8px 12px' }}>제목</th>
          <th scope="col" style={{ padding: '8px 12px' }}>담당자</th>
          <th scope="col" style={{ padding: '8px 12px' }}>등록일</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.no} style={{ borderTop: '1px solid var(--kb-color-border-subtle)' }}>
            <td style={{ padding: '8px 12px', fontVariantNumeric: 'tabular-nums' }}>{r.no}</td>
            <td style={{ padding: '8px 12px' }}>{r.title}</td>
            <td style={{ padding: '8px 12px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {/* 이름이 바로 옆에 보이므로 alt=""로 장식 처리해 두 번 읽지 않게 한다. */}
                <Avatar name={r.owner} alt="" size="small" />
                <span>
                  {r.owner}
                  <span style={{ color: 'var(--kb-color-text-secondary)' }}> · {r.team}</span>
                </span>
              </span>
            </td>
            <td style={{ padding: '8px 12px', fontVariantNumeric: 'tabular-nums' }}>{r.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
