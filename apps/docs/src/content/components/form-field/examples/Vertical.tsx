import { FormField, Input, NumberInput } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
      <FormField label="거래처명" required>
        <Input />
      </FormField>
      <FormField label="여신 한도" help="0이면 한도 없음">
        <NumberInput min={0} suffix="원" />
      </FormField>
    </div>
  );
}
