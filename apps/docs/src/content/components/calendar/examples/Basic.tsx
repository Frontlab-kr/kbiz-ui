import { Calendar, formatDate } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [date, setDate] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Calendar value={date} onSelect={setDate} />
      <p style={{ margin: 0 }}>
        선택한 날짜: <code>{date ? formatDate(date) : '없음'}</code>
      </p>
    </div>
  );
}
