import { Select } from '@kbiz-ui/react';

const options = [
  { value: 'active', label: '거래 중' },
  { value: 'hold', label: '거래 보류' },
  { value: 'stop', label: '거래 중지 (권한 없음)', disabled: true },
];

export default function Disabled() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select aria-label="거래 상태" options={options} defaultValue="active" />
      <Select aria-label="거래 상태 (비활성)" options={options} defaultValue="hold" disabled />
    </div>
  );
}
