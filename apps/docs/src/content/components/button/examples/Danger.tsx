import { Button } from '@kbiz-ui/react';

export default function DangerDemo() {
  return (
    <div className="row">
      <Button danger>삭제</Button>
      <Button type="primary" danger>
        영구 삭제
      </Button>
      <Button type="text" danger>
        행 삭제
      </Button>
    </div>
  );
}
