import { NumberInput } from '@kbiz-ui/react';

export default function Range() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="수량" min={1} max={999} defaultValue={10} suffix="개" />
      <NumberInput aria-label="재고 조정" defaultValue={-20} suffix="개" />
    </div>
  );
}
