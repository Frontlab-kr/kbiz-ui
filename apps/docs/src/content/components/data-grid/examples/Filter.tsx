import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(120);

/** 헤더 아래 필터 줄. 글자·숫자·날짜는 포함 검색, 구분·사용은 목록에서 고른다. */
export default function Filter() {
  return (
    <DataGrid
      aria-label="거래처 목록 (필터)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      filterable
      height={400}
    />
  );
}
