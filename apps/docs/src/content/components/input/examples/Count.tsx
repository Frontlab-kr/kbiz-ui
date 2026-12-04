import { FormField, Input } from '@kbiz-ui/react';

export default function Count() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="거래처 약칭">
        <Input showCount maxLength={20} defaultValue="한빛상사" />
      </FormField>
    </div>
  );
}
