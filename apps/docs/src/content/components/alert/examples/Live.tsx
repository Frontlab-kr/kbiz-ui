import { Alert, Button } from '@kbiz-ui/react';
import { useState } from 'react';

/** 저장 결과처럼 동작 뒤에 나타나는 안내는 live로 바로 읽힌다. */
export default function Live() {
  const [error, setError] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <Button onClick={() => setError(true)}>저장</Button>
      {error && (
        <Alert
          type="error"
          live
          title="저장하지 못했습니다."
          description="필수 항목 2개가 비어 있습니다: 거래처명, 사업자번호"
          closable
          onClose={() => setError(false)}
        />
      )}
    </div>
  );
}
