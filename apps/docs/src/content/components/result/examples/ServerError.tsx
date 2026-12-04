import { Button, Result } from '@kbiz-ui/react';

export default function ServerError() {
  return (
    <Result
      status="500"
      title="일시적인 오류가 발생했습니다"
      subTitle="불편을 드려 죄송합니다. 잠시 후 새로 고침해 주세요."
      extra={
        <>
          <Button>메인으로</Button>
          <Button type="primary" onClick={() => window.location.reload()}>
            새로 고침
          </Button>
        </>
      }
    />
  );
}
