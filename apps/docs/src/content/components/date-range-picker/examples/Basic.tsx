import { DateRangePicker, type DateRange } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [range, setRange] = useState<DateRange>(['2026-11-04', '2026-12-04']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DateRangePicker aria-label="조회기간" value={range} onChange={setRange} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(range)}</code>
      </p>
    </div>
  );
}
