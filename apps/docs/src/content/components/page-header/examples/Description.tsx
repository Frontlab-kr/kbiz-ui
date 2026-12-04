import { PageHeader } from '@kbiz-ui/patterns';

export default function Description() {
  return (
    <PageHeader
      title="주문 조회"
      level={2}
      description="최근 3개월 주문만 조회됩니다. 이전 주문은 주문 이력 화면에서 확인하세요."
    />
  );
}
