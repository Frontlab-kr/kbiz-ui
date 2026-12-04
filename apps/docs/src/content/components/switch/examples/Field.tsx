import { FormField, Switch } from '@kbiz-ui/react';

export default function Field() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <FormField label="사용 여부" layout="horizontal">
        <Switch defaultChecked />
      </FormField>
      <FormField label="전자결재 연동" layout="horizontal" help="관리자만 바꿀 수 있습니다." disabled>
        <Switch />
      </FormField>
    </div>
  );
}
