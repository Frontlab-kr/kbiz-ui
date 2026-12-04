import { Input } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Clear() {
  const [keyword, setKeyword] = useState('삼성전자');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="검색어" allowClear value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <p style={{ margin: 0 }}>
        입력값: <strong>{keyword || '(비어 있음)'}</strong>
      </p>
    </div>
  );
}
