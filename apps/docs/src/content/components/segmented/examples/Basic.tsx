import { Segmented } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [unit, setUnit] = useState('월');
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <Segmented aria-label="조회 단위" options={['일', '주', '월', '분기', '연']} value={unit} onChange={setUnit} />
      <p style={{ margin: 0 }}>
        값: <code>{unit}</code>
      </p>
    </div>
  );
}
