import { Badge } from '@kbiz-ui/react';

const systems = [
  { name: '전자결재 연계', status: '장애', color: 'danger' },
  { name: 'ERP 회계 연계', status: '정상', color: 'primary' },
  { name: '택배사 송장 연계', status: '중지', color: 'default' },
] as const;

/** 점(dot)은 읽히지 않으므로 상태는 반드시 글자로 함께 쓴다. 색만으로 상태를 구분하지 않는다. */
export default function StatusDot() {
  return (
    <table style={{ borderCollapse: 'collapse', minWidth: 320 }}>
      <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>외부 연계 상태</caption>
      <thead>
        <tr>
          <th scope="col" style={{ textAlign: 'left', padding: '6px 12px 6px 0' }}>
            연계명
          </th>
          <th scope="col" style={{ textAlign: 'left', padding: '6px 0' }}>
            상태
          </th>
        </tr>
      </thead>
      <tbody>
        {systems.map((s) => (
          <tr key={s.name}>
            <td style={{ padding: '6px 12px 6px 0' }}>{s.name}</td>
            <td style={{ padding: '6px 0' }}>
              <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <Badge dot color={s.color} />
                {s.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
