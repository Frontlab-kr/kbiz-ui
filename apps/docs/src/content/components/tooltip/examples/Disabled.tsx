import { Button, Tooltip } from '@kbiz-ui/react';

export default function Disabled() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Tooltip title="마감된 전표는 삭제할 수 없습니다">
        <Button danger disabled>
          삭제
        </Button>
      </Tooltip>
      <span style={{ fontSize: 13 }}>마감된 전표는 삭제할 수 없습니다.</span>
    </div>
  );
}
