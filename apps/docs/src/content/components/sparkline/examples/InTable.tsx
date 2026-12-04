import { Sparkline } from '@kbiz-ui/charts';

const rows = [
  { name: '본사 영업1팀', total: '12억 4,200만', trend: [8.2, 9.1, 9.8, 10.4, 11.0, 12.4] },
  { name: '본사 영업2팀', total: '9억 8,600만', trend: [11.2, 10.8, 10.1, 10.6, 9.9, 9.9] },
  { name: '부산 지점', total: '4억 1,300만', trend: [2.9, 3.4, 3.1, 3.8, 4.0, 4.1] },
];

const cell = { padding: '6px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)' };

/** 표 셀에 넣을 때는 width를 정해 열 너비를 고정한다. */
export default function InTable() {
  return (
    <table style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th scope="col" style={cell}>
            부서
          </th>
          <th scope="col" style={{ ...cell, textAlign: 'right' }}>
            6개월 매출(원)
          </th>
          <th scope="col" style={cell}>
            추세
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name}>
            <th scope="row" style={{ ...cell, fontWeight: 'normal', textAlign: 'left' }}>
              {r.name}
            </th>
            <td style={{ ...cell, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.total}</td>
            <td style={cell}>
              <Sparkline aria-label={`${r.name} 월 매출 추세`} data={r.trend} width={96} height={20} area={false} valueFormat={(v) => `${v}억 원`} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
