import { Button } from '@kbiz-ui/react';

export default function TypesDemo() {
  return (
    <div className="row">
      <Button type="primary">조회</Button>
      <Button>초기화</Button>
      <Button type="text">닫기</Button>
      <Button type="link">상세 보기</Button>
    </div>
  );
}
