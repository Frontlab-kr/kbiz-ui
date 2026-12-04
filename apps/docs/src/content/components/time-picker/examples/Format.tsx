import { TimePicker } from '@kbiz-ui/react';

export default function Format() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 180 }}>
      <TimePicker aria-label="접수 시각 (초까지)" format="HH:mm:ss" defaultValue="13:05:30" />
      <TimePicker aria-label="방문 시각 (오전·오후)" use12Hours defaultValue="14:30" />
    </div>
  );
}
