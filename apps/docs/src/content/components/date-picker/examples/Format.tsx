import { DatePicker } from '@kbiz-ui/react';

export default function Format() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="점 구분" defaultValue="2026-12-04" />
      <DatePicker aria-label="하이픈 구분" format="YYYY-MM-DD" defaultValue="2026-12-04" />
    </div>
  );
}
