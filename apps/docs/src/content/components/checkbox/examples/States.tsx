import { Checkbox } from '@kbiz-ui/react';

export default function States() {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Checkbox>선택 안 함</Checkbox>
      <Checkbox defaultChecked>선택</Checkbox>
      <Checkbox indeterminate>일부 선택</Checkbox>
      <Checkbox disabled>비활성</Checkbox>
      <Checkbox disabled defaultChecked>
        선택 비활성
      </Checkbox>
    </div>
  );
}
