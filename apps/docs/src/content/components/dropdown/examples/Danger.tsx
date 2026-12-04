import { Button, Dropdown } from '@kbiz-ui/react';

export default function Danger() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Dropdown
        placement="bottomRight"
        menu={{
          items: [
            { key: 'copy', label: '복사해서 신규' },
            { key: 'history', label: '변경 이력' },
            { type: 'divider' },
            { key: 'delete', label: '거래처 삭제', danger: true },
          ],
        }}
      >
        <Button>더 보기</Button>
      </Dropdown>
    </div>
  );
}
