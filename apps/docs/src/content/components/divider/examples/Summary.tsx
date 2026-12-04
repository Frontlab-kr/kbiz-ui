import { Divider } from '@kbiz-ui/react';

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;
const supply = 1830000;
const vat = supply / 10;

const row = { display: 'flex', justifyContent: 'space-between' } as const;
const dl = { display: 'grid', gap: 4, margin: 0 } as const;

/** 금액 요약. 항목과 합계 사이를 점선으로 나눈다. (dl 안에는 구분선을 넣을 수 없어 목록을 둘로 나눈다.) */
export default function Summary() {
  return (
    <div
      style={{
        width: 280,
        padding: 16,
        borderRadius: 'var(--kb-radius-lg)',
        background: 'var(--kb-color-bg-muted)',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <dl style={dl}>
        <div style={row}>
          <dt>공급가액</dt>
          <dd style={{ margin: 0 }}>{won(supply)}</dd>
        </div>
        <div style={row}>
          <dt>부가세</dt>
          <dd style={{ margin: 0 }}>{won(vat)}</dd>
        </div>
      </dl>
      <Divider dashed />
      <dl style={dl}>
        <div style={{ ...row, fontWeight: 700 }}>
          <dt>합계</dt>
          <dd style={{ margin: 0 }}>{won(supply + vat)}</dd>
        </div>
      </dl>
    </div>
  );
}
