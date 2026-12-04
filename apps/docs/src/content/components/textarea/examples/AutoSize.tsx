import { FormField, Textarea } from '@kbiz-ui/react';

export default function AutoSize() {
  return (
    <div style={{ maxWidth: 480 }}>
      <FormField label="처리 내용">
        <Textarea autoSize={{ minRows: 2, maxRows: 6 }} placeholder="줄을 바꾸면 6줄까지 늘어납니다" />
      </FormField>
    </div>
  );
}
