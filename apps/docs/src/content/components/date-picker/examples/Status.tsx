import { DatePicker } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="작게" size="small" defaultValue="2026-12-04" />
      <DatePicker aria-label="오류" status="error" />
      <DatePicker aria-label="읽기 전용" readOnly defaultValue="2026-12-04" />
      <DatePicker aria-label="비활성" disabled defaultValue="2026-12-04" />
    </div>
  );
}
