import { FormField, NumberInput } from '@kbiz-ui/react';

export default function Controls() {
  return (
    <div style={{ maxWidth: 200 }}>
      <FormField label="발주 수량">
        <NumberInput controls min={0} max={999} defaultValue={10} suffix="개" />
      </FormField>
    </div>
  );
}
