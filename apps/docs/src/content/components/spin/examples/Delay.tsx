import { Button, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * delay를 주면 그보다 빨리 끝나는 요청에서는 아예 표시하지 않는다.
 * 0.2초 응답은 깜박임 없이 결과만 바뀌고, 2초 응답일 때만 0.5초 뒤부터 회전 아이콘이 보인다.
 */
export default function Delay() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('조회 전');

  const search = (ms: number) => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResult(`${(ms / 1000).toFixed(1)}초 만에 32건을 조회했습니다.`);
    }, ms);
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => search(200)}>
          빠른 조회(0.2초)
        </Button>
        <Button onClick={() => search(2000)}>
          느린 조회(2초)
        </Button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 24 }}>
        <Spin spinning={loading} delay={500} size="small" />
        <span>{loading ? '' : result}</span>
      </div>
    </div>
  );
}
