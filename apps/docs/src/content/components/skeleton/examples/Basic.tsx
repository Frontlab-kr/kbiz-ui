import { Skeleton } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Skeleton rows={3} />
    </div>
  );
}
