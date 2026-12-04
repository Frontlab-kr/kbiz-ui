import { Button, Tooltip } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tooltip title="조회 결과를 엑셀 파일로 내려받습니다.">
        <Button>엑셀</Button>
      </Tooltip>
      <Tooltip title="마지막 조회 조건으로 다시 조회합니다.">
        <Button>새로 고침</Button>
      </Tooltip>
    </div>
  );
}
