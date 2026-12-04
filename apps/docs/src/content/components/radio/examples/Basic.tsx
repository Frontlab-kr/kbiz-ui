import { RadioGroup } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [useYn, setUseYn] = useState('');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <RadioGroup
        aria-label="사용 여부"
        options={[
          { label: '전체', value: '' },
          { label: '사용', value: 'Y' },
          { label: '미사용', value: 'N' },
        ]}
        value={useYn}
        onChange={setUseYn}
      />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(useYn)}</code>
      </p>
    </div>
  );
}
