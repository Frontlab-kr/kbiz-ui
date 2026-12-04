import { Button, Result } from '@kbiz-ui/react';

export default function Success() {
  return (
    <Result
      status="success"
      title="거래처를 등록했습니다"
      subTitle="(주)한빛상사 · 거래처 코드 C-20261205-014"
      extra={
        <>
          <Button>목록으로</Button>
          <Button type="primary">상세 보기</Button>
        </>
      }
    />
  );
}
