import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const fields: Array<[string, string]> = [
  ['거래처명', '(주)한빛상사'],
  ['사업자번호', '214-86-12345'],
  ['대표자', '정우성'],
  ['담당자', '김민준 (010-1234-5678)'],
  ['결제 조건', '월말 마감 익월 25일'],
  ['주소', '서울특별시 중구 세종대로 110'],
];

/**
 * 상세 폼 자리표시. 항목 이름(라벨)은 미리 알고 있으므로 그대로 보여 주고, 값 자리만 막대로 잡는다.
 * 보이는 라벨 열은 aria-hidden으로 숨기고, 화면 낭독기에는 값 옆의 숨긴 dt로 이름을 읽어 준다.
 * 값 칸마다 Skeleton을 두면 "불러오는 중"이 항목 수만큼 읽히므로, 값 열 전체를 Skeleton 하나로 감싼다.
 * 상세처럼 오래 볼 화면은 active={false}로 반짝임을 꺼서 덜 어수선하게 한다.
 */
export default function DetailForm() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <section
        aria-label="거래처 상세"
        style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: '0 16px', padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-subtle)' }}
      >
        <div style={{ display: 'grid', gap: 12, color: 'var(--kb-color-text-secondary)' }} aria-hidden="true">
          {fields.map(([label]) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        <Skeleton loading={loading} title={false} rows={fields.length} active={false}>
          <dl style={{ display: 'grid', gap: 12, margin: 0 }}>
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{label}</dt>
                <dd style={{ margin: 0 }}>{value}</dd>
              </div>
            ))}
          </dl>
        </Skeleton>
      </section>
    </div>
  );
}
