import { Button } from '@kbiz-ui/react';

/** 화면 상단 버튼 영역: 주 버튼(조회)은 하나만, 삭제는 danger */
export default function ToolbarDemo() {
  return (
    <div className="row">
      <Button type="primary">조회</Button>
      <Button>신규</Button>
      <Button>저장</Button>
      <Button danger>삭제</Button>
      <Button>엑셀</Button>
    </div>
  );
}
