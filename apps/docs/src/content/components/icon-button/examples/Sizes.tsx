import { IconButton } from '@kbiz-ui/react';
import { RefreshIcon } from './icons';

export default function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <IconButton icon={RefreshIcon} label="새로고침 (작게)" size="small" />
      <IconButton icon={RefreshIcon} label="새로고침" />
      <IconButton icon={RefreshIcon} label="새로고침 (크게)" size="large" />
    </div>
  );
}
