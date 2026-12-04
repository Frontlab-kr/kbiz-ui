import { MonthPicker } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [month, setMonth] = useState<string | null>('2026-12');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 180 }}>
      <MonthPicker aria-label="정산월" value={month} onChange={setMonth} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(month)}</code>
      </p>
    </div>
  );
}
