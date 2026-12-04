import { DatePicker, todayISO } from '@kbiz-ui/react';

/** 주말은 고를 수 없게 막는다 */
const isWeekend = (date: string) => {
  const day = new Date(`${date}T00:00:00`).getDay();
  return day === 0 || day === 6;
};

export default function Limit() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="납기일 (오늘 이후)" min={todayISO()} placeholder="오늘 이후" />
      <DatePicker aria-label="출근일 (평일만)" disabledDate={isWeekend} placeholder="평일만" />
    </div>
  );
}
