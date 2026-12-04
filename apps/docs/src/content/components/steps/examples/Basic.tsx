import { Steps } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Steps
      current={1}
      items={[
        { title: '기안', description: '김민준 · 12.01 09:12' },
        { title: '팀장 승인', description: '이서연' },
        { title: '재무 검토' },
        { title: '완료' },
      ]}
    />
  );
}
