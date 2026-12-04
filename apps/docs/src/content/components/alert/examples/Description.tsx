import { Alert, Button } from '@kbiz-ui/react';

export default function Description() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Alert
        type="warning"
        title="입력 시 주의 사항"
        description="거래처 코드는 저장 후 바꿀 수 없습니다. 사업자번호가 같은 거래처가 이미 있으면 저장되지 않습니다."
        closable
      />
      <Alert type="info" title="새 결재선 기능이 추가되었습니다." action={<Button size="small">자세히 보기</Button>} closable />
    </div>
  );
}
