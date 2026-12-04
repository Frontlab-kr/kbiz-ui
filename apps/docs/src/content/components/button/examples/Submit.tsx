import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function SubmitDemo() {
  const [message, setMessage] = useState('');
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        setMessage('조회했습니다');
      }}
    >
      {/* 기본값 type="button" — 눌러도 폼이 제출되지 않는다 */}
      <Button onClick={() => setMessage('초기화했습니다 (제출 안 됨)')}>초기화</Button>
      {/* 제출 버튼은 htmlType="submit"을 명시한다 */}
      <Button type="primary" htmlType="submit">
        조회
      </Button>
      <span role="status">{message}</span>
    </form>
  );
}
