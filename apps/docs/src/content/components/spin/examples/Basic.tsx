import { Spin } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Spin size="small" />
      <Spin />
      <Spin size="large" />
      <Spin tip="조회 중입니다" />
    </div>
  );
}
