import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const kpis = [
  { label: '오늘 수주', value: '42건', sub: '전일 대비 +6건' },
  { label: '출고 대기', value: '17건', sub: '오전 마감 9건' },
  { label: '미수금', value: '3.1억 원', sub: '30일 초과 14건' },
];

const card = { padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-subtle)', minHeight: 96 };

/**
 * 요약 카드 자리표시. 카드 틀(면 색·크기)은 그대로 두고 안쪽 글자만 막대로 바꿔 자리가 흔들리지 않게 한다.
 * 막대는 --kb-color-bg-muted 색이라 카드 면은 그보다 밝은 --kb-color-bg-subtle을 쓴다.
 * 카드마다 Skeleton을 두면 "불러오는 중"이 카드 수만큼 읽힌다. 카드를 따로 불러오는 화면이 아니라면 카드 수를 3~4개로 줄여 쓴다.
 */
export default function Cards() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 560 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
        {kpis.map((k) => (
          <div key={k.label} style={card}>
            <Skeleton loading={loading} rows={1}>
              <div style={{ color: 'var(--kb-color-text-secondary)' }}>{k.label}</div>
              <div style={{ fontSize: 'var(--kb-font-size-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{k.value}</div>
              <div style={{ color: 'var(--kb-color-text-secondary)', fontSize: 'var(--kb-font-size-sm)' }}>{k.sub}</div>
            </Skeleton>
          </div>
        ))}
      </div>
    </div>
  );
}
