import { FormField, Input, NumberInput, Textarea } from '@kbiz-ui/react';

export default function Horizontal() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
      <FormField label="거래처코드" layout="horizontal" labelWidth={96}>
        <Input defaultValue="C-0001" readOnly />
      </FormField>
      <FormField label="거래처명" layout="horizontal" labelWidth={96} required>
        <Input />
      </FormField>
      <FormField label="여신 한도" layout="horizontal" labelWidth={96}>
        <NumberInput min={0} suffix="원" />
      </FormField>
      <FormField label="비고" layout="horizontal" labelWidth={96}>
        <Textarea rows={2} />
      </FormField>
    </div>
  );
}
