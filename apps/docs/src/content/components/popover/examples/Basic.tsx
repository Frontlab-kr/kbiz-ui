import { Button, Popover } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Popover
      title="(주)한빛상사"
      content={
        <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', margin: 0 }}>
          <dt>사업자번호</dt>
          <dd style={{ margin: 0 }}>214-86-12345</dd>
          <dt>담당자</dt>
          <dd style={{ margin: 0 }}>김민준</dd>
          <dt>여신 한도</dt>
          <dd style={{ margin: 0 }}>15,000,000원</dd>
        </dl>
      }
    >
      <Button>거래처 요약</Button>
    </Popover>
  );
}
