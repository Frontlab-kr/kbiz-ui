import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="조회조건을 초기화할까요?"
        description="입력한 조건이 모두 지워집니다."
        onConfirm={() => setMessage('초기화했습니다.')}
        onCancel={() => setMessage('취소했습니다.')}
      >
        <Button>초기화</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
