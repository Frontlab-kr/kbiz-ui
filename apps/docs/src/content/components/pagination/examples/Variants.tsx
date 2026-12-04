import { Pagination } from '@kbiz-ui/react';

export default function Variants() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Pagination simple total={500} aria-label="간단 모드 페이지 이동" />
      <Pagination size="small" total={500} defaultCurrent={6} aria-label="작은 크기 페이지 이동" showTotal={(total, [from, to]) => `${from}-${to} / 전체 ${total}건`} />
      <Pagination total={500} disabled aria-label="비활성 페이지 이동" />
    </div>
  );
}
