import { Calendar } from '@kbiz-ui/react';

// 공휴일 데이터는 내장하지 않는다. 회사 휴일 API나 공공데이터에서 받아 넘긴다.
const holidays: Record<string, string> = {
  '2026-12-25': '성탄절',
  '2026-12-31': '창립기념일',
  '2027-01-01': '신정',
  '2027-02-06': '설날 연휴',
  '2027-02-07': '설날',
  '2027-02-08': '설날 연휴',
  '2027-02-09': '대체공휴일',
};

export default function Holidays() {
  return <Calendar defaultMonth="2026-12" holidays={holidays} />;
}
