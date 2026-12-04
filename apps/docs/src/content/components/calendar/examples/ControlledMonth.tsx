import { Calendar, Segmented, type CalendarEvent } from '@kbiz-ui/react';
import { useState } from 'react';

const deliveries: CalendarEvent[] = [
  { key: 'o-1021', date: '2026-11-27', title: '(주)한빛상사 12박스' },
  { key: 'o-1035', date: '2026-12-03', title: '대성물산 4박스' },
  { key: 'o-1040', date: '2026-12-03', title: '서울유통 20박스' },
  { key: 'o-1052', date: '2026-12-18', title: '미래테크 2박스' },
  { key: 'o-1060', date: '2027-01-08', title: '(주)한빛상사 8박스' },
];

const months = ['2026-11', '2026-12', '2027-01'];

export default function ControlledMonth() {
  const [month, setMonth] = useState('2026-12');
  const count = deliveries.filter((d) => d.date.startsWith(month)).length;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Segmented
          aria-label="조회 월"
          options={months.map((m) => ({ value: m, label: `${Number(m.slice(5))}월` }))}
          value={months.includes(month) ? month : ''}
          onChange={setMonth}
        />
        <span>
          {month.replace('-', '.')} 배송 예정 <strong>{count}</strong>건
        </span>
      </div>
      <Calendar month={month} onMonthChange={setMonth} events={deliveries} />
    </div>
  );
}
