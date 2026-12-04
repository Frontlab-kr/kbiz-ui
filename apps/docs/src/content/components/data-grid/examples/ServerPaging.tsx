import { DataGrid } from '@kbiz-ui/grid';
import { useEffect, useState } from 'react';
import { customerColumns, makeCustomers, type Customer } from './data';

// 서버 대신 쓰는 예제 함수: 한 페이지만 돌려준다.
const all = makeCustomers(1234);
function fetchPage(page: number, size: number): Promise<{ rows: Customer[]; total: number }> {
  return new Promise((resolve) => setTimeout(() => resolve({ rows: all.slice((page - 1) * size, page * size), total: all.length }), 300));
}

/** 서버 모드: total을 주면 data에는 현재 페이지만 넣고, onChange에서 다시 조회한다. */
export default function ServerPaging() {
  const [query, setQuery] = useState({ page: 1, size: 20 });
  const [result, setResult] = useState<{ rows: Customer[]; total: number }>({ rows: [], total: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchPage(query.page, query.size).then((r) => {
      if (!alive) return;
      setResult(r);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [query]);

  return (
    <DataGrid
      aria-label="거래처 목록 (서버 페이지)"
      columns={customerColumns}
      data={result.rows}
      rowKey="code"
      rowNumber
      loading={loading}
      height={420}
      pagination={{
        current: query.page,
        pageSize: query.size,
        total: result.total,
        onChange: (page, size) => setQuery({ page, size }),
      }}
    />
  );
}
