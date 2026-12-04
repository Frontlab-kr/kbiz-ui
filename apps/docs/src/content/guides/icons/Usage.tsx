import { Delete, Download, Save, Search, Settings } from '@kbiz-ui/icons';
import { Button, IconButton } from '@kbiz-ui/react';

export default function Usage() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Button type="primary" icon={<Search />}>
        조회
      </Button>
      <Button icon={<Save />}>저장</Button>
      <Button danger icon={<Delete />}>
        삭제
      </Button>
      <Button icon={<Download />}>엑셀 다운로드</Button>
      <IconButton label="설정" icon={<Settings />} />
    </div>
  );
}
