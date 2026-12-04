import { Tag } from '@kbiz-ui/react';

const Check = (
  <svg viewBox="0 0 16 16">
    <path d="m3.5 8.5 3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Icon() {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <Tag color="success" icon={Check}>
        승인
      </Tag>
      <Tag color="error">반려</Tag>
    </div>
  );
}
