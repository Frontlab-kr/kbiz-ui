import { Divider, FormField, Input } from '@kbiz-ui/react';

export default function Text() {
  return (
    <div style={{ width: 360 }}>
      <Divider orientation="left">
        <h3>기본 정보</h3>
      </Divider>
      <FormField label="거래처명" layout="horizontal">
        <Input />
      </FormField>
      <Divider orientation="left">
        <h3>담당자</h3>
      </Divider>
      <FormField label="이름" layout="horizontal">
        <Input />
      </FormField>
      <Divider dashed />
      <p style={{ margin: 0 }}>가운데 글자는 orientation을 주지 않으면 됩니다.</p>
      <Divider>또는</Divider>
    </div>
  );
}
