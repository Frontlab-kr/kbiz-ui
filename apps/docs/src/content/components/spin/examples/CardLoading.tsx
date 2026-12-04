import { Refresh } from '@kbiz-ui/icons';
import { Card, IconButton, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

type Panel = { title: string; rows: Array<[string, string]> };

const panels: Panel[] = [
  {
    title: '이번 달 매출',
    rows: [
      ['매출액', '1,284,500,000원'],
      ['전월 대비', '+8.2%'],
    ],
  },
  {
    title: '미수금',
    rows: [
      ['미수 잔액', '312,700,000원'],
      ['30일 초과', '14건'],
    ],
  },
];

/** 대시보드 카드마다 따로 새로 고친다. 카드 하나만 덮어 다른 카드는 계속 볼 수 있다. */
function PanelCard({ panel }: { panel: Panel }) {
  const [loading, setLoading] = useState(false);
  return (
    <Card
      title={panel.title}
      headingLevel={4}
      size="small"
      extra={
        <IconButton
          size="small"
          type="text"
          icon={<Refresh size={16} />}
          label={`${panel.title} 새로 고침`}
          onClick={() => {
            if (loading) return; // disabled로 막으면 포커스를 잃으므로 처리 중에는 무시만 한다.
            setLoading(true);
            setTimeout(() => setLoading(false), 1500);
          }}
        />
      }
    >
      <Spin spinning={loading} size="small" delay={150}>
        <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', margin: 0 }}>
          {panel.rows.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt style={{ color: 'var(--kb-color-text-secondary)' }}>{k}</dt>
              <dd style={{ margin: 0, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</dd>
            </div>
          ))}
        </dl>
      </Spin>
    </Card>
  );
}

export default function CardLoading() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, width: '100%', maxWidth: 520 }}>
      {panels.map((p) => (
        <PanelCard key={p.title} panel={p} />
      ))}
    </div>
  );
}
