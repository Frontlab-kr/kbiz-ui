import { FormField, Segmented } from '@kbiz-ui/react';

const options = ['전체', '진행', '완료', { label: '보류', value: '보류', disabled: true }];

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 360 }}>
      <Segmented aria-label="작게" size="small" options={options} />
      <Segmented aria-label="기본" options={options} />
      <Segmented aria-label="크게" size="large" options={options} />
      <FormField label="처리 상태 (block)">
        <Segmented block options={options} defaultValue="진행" />
      </FormField>
      <Segmented aria-label="비활성" options={options} disabled />
    </div>
  );
}
