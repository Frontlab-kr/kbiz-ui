import { NumberInput } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [amount, setAmount] = useState<number | null>(1500000);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="공급가액" value={amount} onChange={setAmount} min={0} suffix="원" />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(amount)}</code>
      </p>
    </div>
  );
}
