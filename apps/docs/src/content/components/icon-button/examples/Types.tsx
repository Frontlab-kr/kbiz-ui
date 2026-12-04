import { IconButton } from '@kbiz-ui/react';
import { PlusIcon, TrashIcon } from './icons';

export default function Types() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <IconButton icon={PlusIcon} label="추가" type="primary" />
      <IconButton icon={PlusIcon} label="추가 (기본)" />
      <IconButton icon={PlusIcon} label="추가 (텍스트)" type="text" />
      <IconButton icon={TrashIcon} label="삭제" danger />
      <IconButton icon={TrashIcon} label="삭제 (비활성)" danger disabled />
    </div>
  );
}
