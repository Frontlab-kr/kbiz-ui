import { addMonths, DateRangePicker, todayISO, type DateRangePreset } from '@kbiz-ui/react';

/** 이번 달 1일 ~ 오늘 */
const thisMonth: DateRangePreset = {
  label: '이번 달',
  range: () => {
    const today = todayISO();
    return [`${today.slice(0, 8)}01`, today];
  },
};

const sixMonths: DateRangePreset = { label: '6개월', range: () => [addMonths(todayISO(), -6), todayISO()] };

export default function Presets() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DateRangePicker aria-label="결재일" presets={[thisMonth, sixMonths]} />
      <DateRangePicker aria-label="계약기간" presets={false} />
    </div>
  );
}
