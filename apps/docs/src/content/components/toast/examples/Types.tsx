import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

function Buttons() {
  const toast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast.success('저장했습니다.')}>완료</Button>
      <Button onClick={() => toast.error('저장하지 못했습니다.', { description: '네트워크 연결을 확인하세요.' })}>오류</Button>
      <Button onClick={() => toast.warning('입력하지 않은 필수 항목이 있습니다.')}>경고</Button>
      <Button onClick={() => toast.info('새 결재 문서가 1건 있습니다.')}>알림</Button>
    </div>
  );
}

// 실제 앱에서는 ToastProvider를 최상위에 한 번만 둡니다.
export default function Types() {
  return (
    <ToastProvider>
      <Buttons />
    </ToastProvider>
  );
}
