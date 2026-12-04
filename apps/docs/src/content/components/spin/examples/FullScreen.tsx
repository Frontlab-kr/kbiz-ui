import { Button, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

const rows = [
  ['2026.12.01', '(주)한빛상사', '4,850,000'],
  ['2026.12.02', '대성물산(주)', '1,320,000'],
  ['2026.12.03', '우리유통', '760,000'],
];

/**
 * 월 마감처럼 끝날 때까지 다른 일을 하면 안 되는 처리는 화면(업무 영역) 전체를 덮는다.
 * 실제 화면에서는 레이아웃의 본문 영역을 Spin으로 감싼다. 덮인 내용은 마우스로 누를 수 없지만
 * 키보드 포커스는 막지 않으므로, 처리 중에는 실행 버튼을 loading으로 막는다(포커스는 그대로 남는다).
 */
export default function FullScreen() {
  const [closing, setClosing] = useState(false);
  const [message, setMessage] = useState('');

  const close = () => {
    setMessage('');
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setMessage('11월 마감을 끝냈습니다.');
    }, 2500);
  };

  return (
    <Spin spinning={closing} size="large" tip="11월 마감 처리 중입니다. 창을 닫지 마세요." style={{ width: '100%', maxWidth: 560 }}>
      <div style={{ display: 'grid', gap: 12, padding: 16, borderRadius: 'var(--kb-radius-xl)', background: 'var(--kb-color-bg-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <strong style={{ fontSize: 'var(--kb-font-size-lg)' }}>월 마감</strong>
          <Button type="primary" loading={closing} onClick={close}>
            11월 마감 실행
          </Button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--kb-color-bg)', borderRadius: 'var(--kb-radius-md)' }}>
          <caption style={{ textAlign: 'left', paddingBottom: 8, color: 'var(--kb-color-text-secondary)' }}>마감 대상 매출 전표</caption>
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'left', padding: '8px 12px' }}>일자</th>
              <th scope="col" style={{ textAlign: 'left', padding: '8px 12px' }}>거래처</th>
              <th scope="col" style={{ textAlign: 'right', padding: '8px 12px' }}>금액(원)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([d, c, a]) => (
              <tr key={d}>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)' }}>{d}</td>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)' }}>{c}</td>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <span role="status">{message}</span>
      </div>
    </Spin>
  );
}
