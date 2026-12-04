import { Alert } from '@kbiz-ui/react';

export default function Types() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Alert title="12월 정산은 31일 18시에 마감됩니다." />
      <Alert type="success" title="전자세금계산서 발행이 완료되었습니다." />
      <Alert type="warning" title="여신 한도의 90%를 사용했습니다." />
      <Alert type="error" title="사업자 상태가 휴업으로 조회되었습니다." />
    </div>
  );
}
