import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

/** loading이 false가 되면 children을 그린다 */
export default function Loaded() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 420 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <Skeleton loading={loading} rows={2}>
        <div>
          <strong>공지</strong>
          <p style={{ margin: '4px 0 0' }}>12월 마감은 12월 26일(금)입니다. 거래처별 미수금을 확인해 주세요.</p>
        </div>
      </Skeleton>
    </div>
  );
}
