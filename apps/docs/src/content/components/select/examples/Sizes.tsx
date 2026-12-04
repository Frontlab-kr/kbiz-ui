import { Select } from '@kbiz-ui/react';

const options = [
  { value: '10', label: '10개씩' },
  { value: '50', label: '50개씩' },
  { value: '100', label: '100개씩' },
];

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select size="small" aria-label="작게" options={options} defaultValue="10" />
      <Select aria-label="기본" options={options} defaultValue="50" />
      <Select size="large" aria-label="크게" options={options} defaultValue="100" />
    </div>
  );
}
