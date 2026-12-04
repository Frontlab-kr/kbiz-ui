import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

/** 서버 요청을 흉내 낸다. 두 번에 한 번 실패한다. */
let count = 0;
const deleteRows = () =>
  new Promise<void>((resolve, reject) => setTimeout(() => (++count % 2 ? resolve() : reject(new Error('fail'))), 800));

export default function Danger() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="선택한 2건을 삭제할까요?"
        description="삭제한 뒤에는 되돌릴 수 없습니다."
        okText="삭제"
        okType="danger"
        placement="bottom"
        onConfirm={async () => {
          setMessage('');
          try {
            await deleteRows();
            setMessage('2건을 삭제했습니다.');
          } catch (e) {
            setMessage('삭제하지 못했습니다. 다시 시도하세요.');
            throw e; // 다시 던지면 확인 창이 열린 채로 남는다.
          }
        }}
      >
        <Button danger>삭제</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
