import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(235);

/** 받은 데이터를 화면에서 나눈다(클라이언트 모드). 정렬은 전체에 적용되고 행 번호는 이어진다. */
export default function Paging() {
  return (
    <DataGrid
      aria-label="거래처 목록 (페이지)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      height={420}
      pagination={{ defaultPageSize: 20, showQuickJumper: true }}
    />
  );
}
