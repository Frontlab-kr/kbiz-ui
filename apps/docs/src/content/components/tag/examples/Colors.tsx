import { Tag } from '@kbiz-ui/react';

export default function Colors() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      <Tag>기본</Tag>
      <Tag color="primary">진행</Tag>
      <Tag color="info">접수</Tag>
      <Tag color="success">정상</Tag>
      <Tag color="warning">보류</Tag>
      <Tag color="danger">거래 중지</Tag>
    </div>
  );
}
