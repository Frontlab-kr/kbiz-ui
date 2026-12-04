import { Button, Dropdown, type DropdownMenuItem } from '@kbiz-ui/react';
import { useState } from 'react';

const items: DropdownMenuItem[] = [
  { key: 'download', label: '엑셀 다운로드' },
  { key: 'upload', label: '엑셀 업로드' },
  { key: 'template', label: '업로드 양식 받기', disabled: true },
  { type: 'divider' },
  { key: 'print', label: '인쇄' },
];

export default function Basic() {
  const [last, setLast] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Dropdown menu={{ items, onClick: ({ key }) => setLast(key) }}>
        <Button>엑셀·인쇄</Button>
      </Dropdown>
      <span role="status">{last && `고른 항목: ${last}`}</span>
    </div>
  );
}
