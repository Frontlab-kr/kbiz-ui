import { TimePicker } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [time, setTime] = useState<string | null>('09:00');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 160 }}>
      <TimePicker aria-label="출근 시각" value={time} onChange={setTime} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(time)}</code>
      </p>
    </div>
  );
}
