import { Button, Dialog, FormField, Input } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Draggable() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>메모 입력</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 메모"
        draggable
        maskClosable={false}
        width={400}
        okText="저장"
        onOk={() => setOpen(false)}
      >
        <FormField label="메모">
          <Input placeholder="제목 영역을 끌어 옮겨 보세요" />
        </FormField>
      </Dialog>
    </>
  );
}
