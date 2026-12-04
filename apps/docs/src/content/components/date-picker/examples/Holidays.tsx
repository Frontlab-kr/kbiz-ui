import { DatePicker, FormField } from '@kbiz-ui/react';

// 공휴일 목록은 보통 서버(공통코드·휴일 테이블)에서 받아 온다.
const holidays = {
  '2026-12-25': '성탄절',
  '2027-01-01': '신정',
};

export default function Holidays() {
  return (
    <div style={{ width: 200 }}>
      <FormField label="출고 예정일">
        <DatePicker defaultValue="2026-12-21" holidays={holidays} />
      </FormField>
    </div>
  );
}
