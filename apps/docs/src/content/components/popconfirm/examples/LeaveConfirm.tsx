import { Button, Input, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * 고친 내용이 있을 때만 묻는다. 고친 게 없으면 disabled로 묻지 않고 버튼의 onClick이 바로 실행된다.
 * okText·cancelText로 버튼 글자를 동작 이름으로 바꾼다.
 */
export default function LeaveConfirm() {
  const [memo, setMemo] = useState('');
  const [message, setMessage] = useState('');
  const dirty = memo !== '';
  const leave = () => {
    setMemo('');
    setMessage('목록으로 돌아갔습니다.');
  };

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <Input aria-label="비고" placeholder="비고를 입력해 보세요" value={memo} onChange={(e) => setMemo(e.target.value)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Popconfirm
          title="저장하지 않고 나갈까요?"
          description="입력한 비고가 사라집니다."
          okText="나가기"
          cancelText="계속 작성"
          disabled={!dirty}
          onConfirm={leave}
        >
          <Button onClick={() => !dirty && leave()}>목록으로</Button>
        </Popconfirm>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}
