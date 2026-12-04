import { FormField, Input, NumberInput } from '@kbiz-ui/react';

export default function LabelAlign() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <FormField label="거래처명" layout="horizontal" labelAlign="right" labelWidth={100} colon required>
        <Input />
      </FormField>
      <FormField
        label="여신 한도"
        layout="horizontal"
        labelAlign="right"
        labelWidth={100}
        colon
        tooltip="외상으로 거래할 수 있는 최대 금액입니다."
      >
        <NumberInput suffix="원" />
      </FormField>
    </div>
  );
}
