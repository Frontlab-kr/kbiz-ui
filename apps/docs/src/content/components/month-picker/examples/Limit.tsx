import { FormField, MonthPicker } from '@kbiz-ui/react';

/** 마감된 월(예: 서버에서 받은 마감 목록)은 고를 수 없다 */
const closed = new Set(['2026-10', '2026-11']);

export default function Limit() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <FormField label="기준월" layout="horizontal" help="2026년 1월 ~ 2026년 12월">
        <MonthPicker min="2026-01" max="2026-12" />
      </FormField>
      <FormField label="정산월" layout="horizontal" help="10·11월은 마감되어 고를 수 없습니다.">
        <MonthPicker format="YYYY-MM" disabledMonth={(m) => closed.has(m)} />
      </FormField>
    </div>
  );
}
