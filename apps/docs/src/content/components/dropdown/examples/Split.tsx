import { DropdownButton } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Split() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <DropdownButton
        type="primary"
        onClick={() => setMessage('저장했습니다.')}
        menu={{
          items: [
            { key: 'save-new', label: '저장 후 신규' },
            { key: 'save-close', label: '저장 후 닫기' },
          ],
          onClick: ({ key }) => setMessage(key === 'save-new' ? '저장하고 새로 입력합니다.' : '저장하고 닫습니다.'),
        }}
      >
        저장
      </DropdownButton>
      <span role="status">{message}</span>
    </div>
  );
}
