import { Button, Checkbox, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

const submitApproval = () => new Promise<void>((resolve) => setTimeout(resolve, 1200));

/**
 * open·onOpenChange로 열림을 직접 관리한다. 열기 전에 필수 조건을 확인하고, 모자라면 열지 않고 안내만 한다.
 * 상신은 서버 요청이라 onConfirm이 Promise를 돌려주고, 끝날 때까지 확인 버튼에 처리 중이 표시된다.
 */
export default function Validate() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox checked={checked} onChange={setChecked}>
        증빙 서류를 첨부했습니다
      </Checkbox>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Popconfirm
          title="지출결의서를 상신할까요?"
          description="상신하면 결재가 끝날 때까지 고칠 수 없습니다."
          okText="상신"
          placement="right"
          open={open}
          onOpenChange={(next) => {
            if (next && !checked) {
              setMessage('증빙 서류 첨부를 먼저 확인하세요.');
              return;
            }
            if (next) setMessage('');
            setOpen(next);
          }}
          onConfirm={async () => {
            await submitApproval();
            setMessage('상신했습니다. 결재선: 팀장 → 재무팀장');
          }}
        >
          <Button type="primary">결재 상신</Button>
        </Popconfirm>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}
