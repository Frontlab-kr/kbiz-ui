import { Button, Result } from '@kbiz-ui/react';

export default function Forbidden() {
  return (
    <Result
      status="403"
      subTitle="인사 정보 조회는 인사팀 권한이 있어야 볼 수 있습니다. 권한이 필요하면 부서 관리자에게 신청하세요."
      extra={
        <>
          <Button>이전 화면</Button>
          <Button type="primary">권한 신청</Button>
        </>
      }
    />
  );
}
