import { Button, Dialog } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>결재 의견</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="결재 의견"
        footer={
          <>
            <Button onClick={() => setOpen(false)}>닫기</Button>
            <Button danger onClick={() => setOpen(false)}>
              반려
            </Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              승인
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>2026년 12월 구매 요청서 (요청자: 김민수)</p>
      </Dialog>
    </>
  );
}
