import { Button, Dialog } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Confirm() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button danger onClick={() => setOpen(true)}>
        삭제
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 삭제"
        description="선택한 거래처 2건을 삭제합니다. 삭제한 뒤에는 되돌릴 수 없습니다."
        okText="삭제"
        okDanger
        width={400}
        onOk={() => {
          setOpen(false);
          setResult('2건을 삭제했습니다.');
        }}
      />
      <p role="status" style={{ margin: 0 }}>
        {result}
      </p>
    </>
  );
}
