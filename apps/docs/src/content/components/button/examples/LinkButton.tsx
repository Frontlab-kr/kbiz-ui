import { Button } from '@kbiz-ui/react';

export default function LinkButton() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button href="#examples">목록으로</Button>
      <Button href="https://github.com/Frontlab-kr/kbiz-ui" target="_blank" type="link">
        저장소 (새 창)
      </Button>
      <Button href="#examples" disabled>
        권한 없음
      </Button>
    </div>
  );
}
