import { Button, Statistic } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Loading() {
  const [loading, setLoading] = useState(true);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <Statistic title="오늘 방문자" value={8421} suffix="명" loading={loading} trend={{ value: 5.4, label: '전일 대비' }} />
        <Statistic title="전환율" value={3.18} precision={2} suffix="%" loading={loading} />
      </div>
      <Button size="small" type="default" onClick={() => setLoading((v) => !v)}>
        {loading ? '불러오기 완료' : '다시 불러오기'}
      </Button>
    </div>
  );
}
