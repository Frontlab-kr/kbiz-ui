import { Button, Empty } from '@kbiz-ui/react';
import { Lock } from '@kbiz-ui/icons';

/** 권한 없음. 기본 상자 그림 대신 자물쇠를 쓰고, 누구에게 무엇을 요청하면 되는지 알려 준다. */
export default function NoPermission() {
  return (
    <Empty
      image={<Lock size={40} />}
      description={
        <>
          <strong>급여 대장을 볼 권한이 없습니다.</strong>
          <br />
          인사팀 관리자에게 ‘급여 조회’ 권한을 요청하세요.
        </>
      }
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <Button href="#no-permission">이전 화면</Button>
        <Button type="primary">권한 신청</Button>
      </div>
    </Empty>
  );
}
