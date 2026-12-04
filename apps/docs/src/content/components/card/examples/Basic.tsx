import { Button, Card } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Card
      title="거래처 기본 정보"
      extra={
        <Button size="small" type="default">
          수정
        </Button>
      }
      style={{ width: 360 }}
    >
      (주)한빛상사 · 대표 김민준 · 02-1234-5678
    </Card>
  );
}
