import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

function Save() {
  const toast = useToast();
  const save = () => {
    toast('저장 중입니다...', { key: 'save', duration: 60000 });
    setTimeout(() => toast.success('3건을 저장했습니다.', { key: 'save' }), 1200);
  };
  return (
    <Button type="primary" onClick={save}>
      저장
    </Button>
  );
}

export default function Update() {
  return (
    <ToastProvider>
      <Save />
    </ToastProvider>
  );
}
