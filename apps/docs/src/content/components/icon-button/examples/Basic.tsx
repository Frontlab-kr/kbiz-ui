import { IconButton } from '@kbiz-ui/react';
import { DownloadIcon, MinusIcon, PlusIcon, RefreshIcon } from './icons';

export default function Basic() {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <IconButton icon={PlusIcon} label="행 추가" />
      <IconButton icon={MinusIcon} label="행 삭제" />
      <IconButton icon={RefreshIcon} label="새로고침" />
      <IconButton icon={DownloadIcon} label="엑셀 다운로드" />
    </div>
  );
}
