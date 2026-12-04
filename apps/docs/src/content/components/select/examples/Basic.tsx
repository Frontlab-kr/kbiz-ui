import { Select } from '@kbiz-ui/react';
import { useState } from 'react';

const options = [
  { value: 'buy', label: '매입처' },
  { value: 'sell', label: '매출처' },
  { value: 'both', label: '매입·매출' },
];

export default function Basic() {
  const [type, setType] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select aria-label="거래처 구분" options={options} value={type} onChange={setType} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(type)}</code>
      </p>
    </div>
  );
}
