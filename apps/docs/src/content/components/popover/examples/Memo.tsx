import { EditNote } from '@kbiz-ui/icons';
import { Button, FormField, Popover, Textarea } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * 작은 입력 폼. 화면을 바꾸지 않고 메모 한 줄을 남길 때 쓴다.
 * 열릴 때 입력값을 저장된 값으로 되돌리고, 저장·취소 버튼으로 닫는다(제어).
 */
export default function Memo() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState('12/10 오후 재통화 요청');
  const [draft, setDraft] = useState(saved);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popover
        title="상담 메모"
        placement="bottom"
        align="start"
        width={320}
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(saved);
          setOpen(next);
        }}
        content={
          <form
            style={{ display: 'grid', gap: 8 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(draft.trim());
              setOpen(false);
            }}
          >
            <FormField label="메모">
              <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={100} showCount rows={3} />
            </FormField>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
              <Button size="small" onClick={() => setOpen(false)}>
                취소
              </Button>
              <Button size="small" type="primary" htmlType="submit">
                저장
              </Button>
            </div>
          </form>
        }
      >
        <Button icon={<EditNote size={16} />}>메모</Button>
      </Popover>
      <span>{saved || '메모 없음'}</span>
    </div>
  );
}
