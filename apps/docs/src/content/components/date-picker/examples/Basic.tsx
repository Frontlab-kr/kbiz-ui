import { DatePicker } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [date, setDate] = useState<string | null>('2026-12-04');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="등록일" value={date} onChange={setDate} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(date)}</code>
      </p>
    </div>
  );
}
