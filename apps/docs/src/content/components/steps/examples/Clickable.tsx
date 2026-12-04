import { Button, Steps } from '@kbiz-ui/react';
import { useState } from 'react';

const titles = ['기본 정보', '거래 조건', '담당자', '확인'];

export default function Clickable() {
  const [current, setCurrent] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Steps
        current={current}
        onChange={setCurrent}
        aria-label="거래처 등록 단계"
        // 아직 지나지 않은 단계로는 건너뛸 수 없게 막는다.
        items={titles.map((title, i) => ({ title, disabled: i > current }))}
      />
      <p style={{ margin: 0 }}>
        {current + 1}단계: {titles[current]} 입력
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          이전
        </Button>
        <Button type="primary" disabled={current === titles.length - 1} onClick={() => setCurrent(current + 1)}>
          다음
        </Button>
      </div>
    </div>
  );
}
