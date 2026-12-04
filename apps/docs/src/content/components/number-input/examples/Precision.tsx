import { NumberInput } from '@kbiz-ui/react';

export default function Precision() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="환율" precision={2} defaultValue={1385.5} suffix="원/USD" />
      <NumberInput aria-label="할인율" precision={1} min={0} max={100} step={0.5} defaultValue={12.5} suffix="%" />
    </div>
  );
}
