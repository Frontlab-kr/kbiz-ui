import { Steps } from '@kbiz-ui/react';

export default function Status() {
  return (
    <Steps
      current={1}
      status="error"
      aria-label="결재 진행 단계"
      items={[
        { title: '기안', description: '김민준' },
        { title: '팀장 승인', description: '반려 — 증빙 누락' },
        { title: '완료' },
      ]}
    />
  );
}
