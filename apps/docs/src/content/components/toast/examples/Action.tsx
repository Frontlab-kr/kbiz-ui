import { Button, useToast } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Action() {
  const toast = useToast();
  const [rows, setRows] = useState(5);

  const remove = () => {
    setRows((n) => n - 1);
    toast.success('1건 삭제했습니다.', {
      key: 'delete',
      duration: 0,
      action: {
        label: '실행 취소',
        onClick: () => setRows((n) => n + 1),
        altText: '목록의 되돌리기 버튼으로도 되돌릴 수 있습니다',
      },
    });
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button danger onClick={remove} disabled={rows === 0}>
        한 건 삭제
      </Button>
      <Button onClick={() => toast.dismiss('delete')}>알림 닫기</Button>
      <span>남은 행: {rows}건</span>
    </div>
  );
}
