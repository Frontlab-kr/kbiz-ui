import { Badge } from '@kbiz-ui/react';

export default function Standalone() {
  return (
    <ul style={{ display: 'grid', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        결재 대기 <Badge count={3} label="3건" />
      </li>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        반려 문서 <Badge count={12} color="primary" label="12건" />
      </li>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        임시 저장 <Badge count={0} showZero color="default" label="0건" />
      </li>
    </ul>
  );
}
