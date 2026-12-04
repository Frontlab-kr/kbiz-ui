import { Button, Descriptions, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

/** 내용을 감싸면 그 위에 덮어 표시한다. delay로 빠른 응답의 깜박임을 막는다. */
export default function Wrapper() {
  const [loading, setLoading] = useState(false);
  const reload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div>
        <Button onClick={reload} loading={loading}>
          다시 조회
        </Button>
      </div>
      <Spin spinning={loading} delay={200} tip="불러오는 중">
        <Descriptions
          aria-label="거래처 요약"
          column={2}
          items={[
            { label: '거래처명', children: '(주)한빛상사' },
            { label: '담당자', children: '김민준' },
            { label: '미수금', children: '3,200,000원' },
            { label: '최근 거래일', children: '2026.12.03' },
          ]}
        />
      </Spin>
    </div>
  );
}
