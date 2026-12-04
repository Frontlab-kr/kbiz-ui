import { FormField, RadioGroup } from '@kbiz-ui/react';

export default function Field() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 480 }}>
      <FormField label="사업자 구분" layout="horizontal" required>
        <RadioGroup name="bizType" options={['법인', '개인', '간이']} defaultValue="법인" />
      </FormField>
      <FormField label="결제 조건" layout="horizontal" error="결제 조건을 고르세요.">
        <RadioGroup name="payTerm" options={['현금', '어음', '카드']} />
      </FormField>
    </div>
  );
}
