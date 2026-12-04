import { Button, Card } from '@kbiz-ui/react';

const rows = [
  ['2026.12.01', '매출', '1,500,000'],
  ['2026.12.03', '수금', '-1,000,000'],
  ['2026.12.04', '매출', '320,000'],
];

/** 표·그리드를 꽉 채워 넣을 때는 bodyPadding={false} */
export default function Flush() {
  return (
    <Card
      title="최근 거래"
      size="small"
      bodyPadding={false}
      extra={
        <Button size="small" type="text">
          전체 보기
        </Button>
      }
      style={{ width: 360 }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['일자', '구분', '금액(원)'].map((h) => (
              <th key={h} scope="col" style={{ padding: '6px 12px', textAlign: h === '금액(원)' ? 'right' : 'left', background: 'var(--kb-color-bg-subtle)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([d, k, v]) => (
            <tr key={d}>
              <td style={{ padding: '6px 12px' }}>{d}</td>
              <td style={{ padding: '6px 12px' }}>{k}</td>
              <td style={{ padding: '6px 12px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
