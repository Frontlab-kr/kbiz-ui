import { Button, Checkbox, Popover } from '@kbiz-ui/react';
import { useState } from 'react';

const columns = ['거래처코드', '거래처명', '담당자', '여신 한도', '등록일'];

export default function Controlled() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(columns);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popover
        title="표시할 컬럼"
        placement="bottom"
        align="start"
        open={open}
        onOpenChange={setOpen}
        content={
          <div style={{ display: 'grid', gap: 6 }}>
            {columns.map((c) => (
              <Checkbox key={c} checked={visible.includes(c)} onChange={(on) => setVisible(on ? [...visible, c] : visible.filter((v) => v !== c))}>
                {c}
              </Checkbox>
            ))}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button size="small" type="primary" onClick={() => setOpen(false)}>
                적용
              </Button>
            </div>
          </div>
        }
      >
        <Button>컬럼 설정</Button>
      </Popover>
      <span>{visible.length}개 표시</span>
    </div>
  );
}
