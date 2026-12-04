import { Radio, RadioGroup } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <RadioGroup aria-label="결재 처리" direction="vertical" defaultValue="approve">
      <Radio value="approve">승인</Radio>
      <Radio value="reject">반려</Radio>
      <Radio value="hold">보류</Radio>
      <Radio value="delegate" disabled>
        전결 (권한 없음)
      </Radio>
    </RadioGroup>
  );
}
