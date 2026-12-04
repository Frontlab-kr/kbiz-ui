import { Select } from '@kbiz-ui/react';

const options = [
  { value: 'cash', label: '현금' },
  { value: 'bill30', label: '어음 30일' },
  { value: 'bill60', label: '어음 60일' },
  { value: 'card', label: '카드' },
];

export default function Clear() {
  return <Select aria-label="결제 조건" options={options} defaultValue="bill30" allowClear style={{ width: 240 }} />;
}
