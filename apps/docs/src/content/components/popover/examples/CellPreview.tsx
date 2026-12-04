import { Button, Popover } from '@kbiz-ui/react';

const orders = [
  {
    no: 'SO-20261203-0012',
    customer: '(주)한빛상사',
    amount: 4_850_000,
    items: [
      { name: 'A4 복사용지(박스)', qty: 120, price: 28_000 },
      { name: '레이저 토너 K', qty: 15, price: 99_000 },
    ],
  },
  {
    no: 'SO-20261203-0015',
    customer: '대성물산(주)',
    amount: 1_320_000,
    items: [{ name: '사무용 의자', qty: 6, price: 220_000 }],
  },
];

const cell = { padding: '8px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)', textAlign: 'left' as const };
const num = { ...cell, textAlign: 'right' as const, fontVariantNumeric: 'tabular-nums' };

/**
 * 목록의 주문번호를 누르면 상세 화면으로 가지 않고 품목을 미리 본다.
 * 셀 오른쪽에 띄우고(placement="right", align="start") 너비를 고정해 표가 가려지는 범위를 줄인다.
 */
export default function CellPreview() {
  return (
    <table style={{ width: '100%', maxWidth: 520, borderCollapse: 'collapse' }}>
      <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>오늘 수주 목록</caption>
      <thead>
        <tr style={{ background: 'var(--kb-color-bg-muted)' }}>
          <th scope="col" style={cell}>주문번호</th>
          <th scope="col" style={cell}>거래처</th>
          <th scope="col" style={{ ...cell, textAlign: 'right' }}>금액(원)</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.no}>
            <td style={cell}>
              <Popover
                title={`${o.no} 품목`}
                placement="right"
                align="start"
                width={300}
                content={
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: 'left', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>품목</th>
                        <th scope="col" style={{ textAlign: 'right', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>수량</th>
                        <th scope="col" style={{ textAlign: 'right', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>단가</th>
                      </tr>
                    </thead>
                    <tbody>
                      {o.items.map((it) => (
                        <tr key={it.name}>
                          <td style={{ paddingTop: 4 }}>{it.name}</td>
                          <td style={{ paddingTop: 4, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{it.qty.toLocaleString()}</td>
                          <td style={{ paddingTop: 4, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{it.price.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                }
              >
                <Button type="link" size="small">
                  {o.no}
                </Button>
              </Popover>
            </td>
            <td style={cell}>{o.customer}</td>
            <td style={num}>{o.amount.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
