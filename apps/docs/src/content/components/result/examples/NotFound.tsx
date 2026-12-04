import { Button, Result } from '@kbiz-ui/react';

export default function NotFound() {
  return (
    <Result
      status="404"
      subTitle="주소가 바뀌었거나 삭제된 메뉴입니다. 메뉴에서 다시 찾아 주세요."
      extra={<Button type="primary">메인으로</Button>}
    />
  );
}
