import { FormField, Input } from '@kbiz-ui/react';

export default function Disabled() {
  return (
    <div style={{ maxWidth: 320 }}>
      <FormField label="사용자 ID" disabled help="ID는 바꿀 수 없습니다.">
        <Input defaultValue="hong.gildong" />
      </FormField>
    </div>
  );
}
