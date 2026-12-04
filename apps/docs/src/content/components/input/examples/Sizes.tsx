import { Input } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input size="small" aria-label="작게" placeholder="small" />
      <Input aria-label="기본" placeholder="middle (기본)" />
      <Input size="large" aria-label="크게" placeholder="large" />
    </div>
  );
}
