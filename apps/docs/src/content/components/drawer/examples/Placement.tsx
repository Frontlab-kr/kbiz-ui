import { Button, Drawer } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Placement() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>변경 이력 (왼쪽)</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="left"
        width={360}
        title="변경 이력"
        extra={
          <Button size="small" onClick={() => window.print()}>
            인쇄
          </Button>
        }
      >
        <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
          <li>2026.12.04 여신 한도 1,000만 → 1,500만 (김민준)</li>
          <li>2026.11.20 담당자 이서연 → 김민준 (박지호)</li>
          <li>2026.10.02 거래처 등록 (이서연)</li>
        </ol>
      </Drawer>
    </>
  );
}
