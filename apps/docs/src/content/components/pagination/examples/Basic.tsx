import { Pagination } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [page, setPage] = useState(1);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Pagination aria-label="기본 예제 페이지 이동" current={page} total={235} pageSize={10} onChange={(p) => setPage(p)} />
      <p style={{ margin: 0 }}>현재 {page}페이지</p>
    </div>
  );
}
