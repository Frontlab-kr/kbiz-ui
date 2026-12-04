import { Tag } from '@kbiz-ui/react';
import { useState } from 'react';

/** 선택한 조회조건을 꼬리표로 보여 주고, × 로 하나씩 지운다. */
export default function Closable() {
  const [conditions, setConditions] = useState(['영업1팀', '법인', '2026.12']);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      <span>적용된 조건:</span>
      {conditions.length === 0 && <span>없음</span>}
      {conditions.map((c) => (
        <Tag key={c} color="primary" closable visible onClose={() => setConditions((list) => list.filter((x) => x !== c))}>
          {c}
        </Tag>
      ))}
    </div>
  );
}
